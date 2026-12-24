/* 목포 지도: 도로 형상·도로명은 OpenStreetMap 실제 데이터, 교통상태·감지 지점은 가상 */
const OVERPASS_URLS = ["https://overpass-api.de/api/interpreter", "https://overpass.private.coffee/api/interpreter"];
const OVERPASS_QUERY = '[out:json][timeout:25];area["boundary"="administrative"]["name"="목포시"]->.m;way["highway"~"^(trunk|primary|secondary|tertiary)$"]["name"](area.m);out geom;';
const CACHE_KEY = "mokpo-roads-v2";

async function loadRoads() {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
    if (cached && Date.now() - cached.at < 7 * 864e5) return cached.roads;
  } catch (e) { /* 캐시 없음 */ }
  for (const url of OVERPASS_URLS) {
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 20000);
      const res = await fetch(url + "?data=" + encodeURIComponent(OVERPASS_QUERY), { signal: ctl.signal });
      clearTimeout(timer);
      if (!res.ok) continue;
      const json = await res.json();
      const roads = json.elements.filter((w) => w.geometry).map((w) => ({
        id: w.id, name: w.tags.name, path: w.geometry.map((g) => [+g.lat.toFixed(5), +g.lon.toFixed(5)]),
      }));
      if (!roads.length) continue;
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), roads })); } catch (e) { /* 저장 실패 무시 */ }
      return roads;
    } catch (e) { /* 다음 서버 시도 */ }
  }
  return null;
}

/* 도로 위 점 가운데 서로 떨어진 곳을 골라 가상 지점으로 사용 */
function pickPoints(roads, count, seed) {
  const all = roads.flatMap((r) => r.path.map((p) => ({ pos: p, road: r.name })))
    .sort((a, b) => hash(seed + a.pos.join()) - hash(seed + b.pos.join()));
  const picked = [];
  for (const c of all) {
    if (picked.length >= count) break;
    if (picked.every((q) => Math.hypot(q.pos[0] - c.pos[0], q.pos[1] - c.pos[1]) > 0.007)) picked.push(c);
  }
  return picked;
}

const pin = (text, color) => L.divIcon({ className: "", iconSize: [26, 26], iconAnchor: [13, 13], html: `<div class="map-pin" style="background:${color}">${text}</div>` });

function MokpoMap({ roads, status, scenario, ai, tick, layers, focus }) {
  const elRef = useRef(null);
  const mapRef = useRef(null);
  const groups = useRef({});
  const lines = useRef([]);

  useEffect(() => {
    const map = L.map(elRef.current, { scrollWheelZoom: false }).setView([34.807, 126.41], 13);
    /* OSM 배경지도는 웹 주소(Referer)가 있어야 제공되므로 파일로 직접 열면 생략 */
    const osm = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> 기여자';
    if (location.protocol === "file:") map.attributionControl.addAttribution(osm);
    else L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: osm, maxZoom: 19, referrerPolicy: "strict-origin-when-cross-origin" }).addTo(map);
    ["traffic", "jam", "parking", "crosswalk"].forEach((k) => (groups.current[k] = L.layerGroup().addTo(map)));
    mapRef.current = map;
    return () => map.remove();
  }, []);

  useEffect(() => {
    if (!roads) return;
    const g = groups.current;
    Object.values(g).forEach((x) => x.clearLayers());
    lines.current = roads.map((r) => ({
      road: r,
      jam: L.polyline(r.path, { weight: 13, opacity: 0, interactive: false }).addTo(g.jam),
      line: L.polyline(r.path, { weight: 5, opacity: 0.9 }).addTo(g.traffic).bindPopup(""),
    }));
    pickPoints(roads, 7, "park").forEach((p, i) => {
      L.circle(p.pos, { radius: 120, color: "#7c3aed", weight: 2, dashArray: "5 5", fillOpacity: 0.18 }).addTo(g.parking);
      L.marker(p.pos, { icon: pin("P", "#7c3aed"), title: "불법주차 감지 구역(가상) " + (i + 1) })
        .bindPopup(`<b>불법주차 감지 구역 ${i + 1} (가상)</b><br>${p.road} 구간에 임의 배치<br>실제 단속·감지 정보가 아닙니다.`).addTo(g.parking);
    });
    pickPoints(roads, 8, "cross").forEach((p, i) => {
      L.marker(p.pos, { icon: pin("횡", "#2563eb"), title: "스마트 횡단보도(가상) " + (i + 1) })
        .bindPopup(`<b>스마트 횡단보도 ${i + 1} (가상)</b><br>${p.road} 위 임의 위치<br>실제 횡단보도·설치 계획 위치가 아닙니다.`).addTo(g.crosswalk);
    });
  }, [roads]);

  useEffect(() => {
    lines.current.forEach(({ road, line, jam }) => {
      const v = roadCongestion(road.name, scenario, ai, tick);
      const lv = levelOf(v);
      line.setStyle({ color: lv.color });
      jam.setStyle({ color: "#ef4444", opacity: v >= 0.65 ? 0.28 : 0 });
      line.setPopupContent(`<b>${road.name}</b><br>혼잡도 ${Math.round(v * 100)} · ${lv.label}<br><span style="color:#b45309">시뮬레이션 데이터</span>`);
    });
  }, [roads, scenario, ai, tick]);

  useEffect(() => {
    const map = mapRef.current;
    Object.entries(groups.current).forEach(([k, g]) => (layers[k] ? g.addTo(map) : map.removeLayer(g)));
  }, [layers]);

  useEffect(() => {
    if (!focus || !roads) return;
    const pts = roads.filter((r) => r.name === focus.name).flatMap((r) => r.path);
    if (pts.length) mapRef.current.fitBounds(L.latLngBounds(pts), { padding: [30, 30], maxZoom: 15 });
  }, [focus]);

  return html`
    <div className="relative isolate overflow-hidden rounded-2xl">
      <div ref=${elRef} className="mokpo-map" aria-label="목포시 교통상황 지도 (시뮬레이션)"></div>
      <div className="pointer-events-none absolute left-14 top-3 z-[500]"><${SimBadge} className="shadow-lg" /></div>
      ${location.protocol === "file:" && status === "ready" && html`
        <div className="absolute inset-x-3 bottom-8 z-[500] rounded-xl bg-navy-950/90 p-3 text-sm text-white">
          파일로 직접 열면 배경지도는 표시되지 않습니다. 폴더의 start.bat 으로 실행하면 배경지도까지 볼 수 있습니다.
        </div>`}
      ${status !== "ready" && html`
        <div className="absolute inset-x-3 bottom-8 z-[500] rounded-xl bg-navy-950/90 p-4 text-white">
          ${status === "loading" ? "OpenStreetMap에서 목포 도로 정보를 불러오는 중입니다…" :
            "도로 데이터 서버에 연결하지 못해 도로별 상태를 표시할 수 없습니다. 임의의 선을 실제 도로처럼 그리지 않습니다. 잠시 후 새로고침해 주세요."}
        </div>`}
    </div>`;
}
