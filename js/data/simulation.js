/* 가상 시뮬레이션 모델. 모든 값은 임의로 만든 것이며 실제 목포시 관측값이 아닙니다. */

const SCENARIOS = [
  { id: "normal", label: "평시", time: "14:00", load: 0.75 },
  { id: "am", label: "출근", time: "08:00", load: 1.15 },
  { id: "pm", label: "퇴근", time: "18:00", load: 1.25 },
  { id: "holiday", label: "명절·축제", time: "11:00", load: 1.45 },
];

/* "AI 적용 가정" 시 보정값: 제안 목표 범위의 중간 수준으로 설정한 가정 */
const AI_ASSUMPTION = { delay: 0.925, speed: 1.07, parking: 0.6 };

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return ((h >>> 0) % 1000) / 1000;
}
const jitter = (seed, tick, amp) => Math.sin(tick * 0.9 + seed * 20) * amp;

/* 도로 1개 구간의 혼잡도 0~1 */
function roadCongestion(key, scenario, ai, tick) {
  const base = 0.18 + hash(key) * 0.55;
  let v = base * scenario.load + jitter(hash(key + "j"), tick, 0.05);
  if (ai) v *= AI_ASSUMPTION.delay;
  return Math.max(0.05, Math.min(0.98, v));
}
const levelOf = (v) => v >= 0.65 ? { label: "혼잡", color: "#ef4444" } : v >= 0.45 ? { label: "서행", color: "#f59e0b" } : { label: "원활", color: "#22c55e" };

function metrics(scenario, ai, tick) {
  const wobble = (s, a) => jitter(s, tick, a);
  const volume = Math.round(2600 * scenario.load + wobble(0.1, 90));
  let speed = 46 - 16 * scenario.load + wobble(0.3, 0.9);
  let congestion = 45 * scenario.load + wobble(0.5, 2);
  let parking = 18 * scenario.load + wobble(0.7, 2);
  if (ai) { speed *= AI_ASSUMPTION.speed; congestion *= AI_ASSUMPTION.delay; parking *= AI_ASSUMPTION.parking; }
  return {
    volume, speed: +speed.toFixed(1), congestion: Math.round(congestion), parking: Math.round(parking),
    pedestrians: Math.max(0, Math.round(14 * scenario.load + wobble(0.2, 4))),
    vulnerable: Math.max(0, Math.round(3 + wobble(0.4, 1.6))),
    extensions: 11 + Math.floor(tick / 4),
  };
}

/* 시간대별 교통량 (대/시) */
function hourlySeries(scenario) {
  const holiday = scenario.id === "holiday";
  return Array.from({ length: 19 }, (_, i) => {
    const h = i + 5;
    const peak = (c, w) => Math.exp(-((h - c) ** 2) / w);
    let v = holiday ? 900 + 2900 * peak(11.5, 8) + 2400 * peak(16.5, 8)
                    : 800 + 2200 * peak(8, 2.5) + 2400 * peak(18, 3.5) + 900 * peak(13, 18);
    v = Math.round(v);
    const delay = +(20 + (v / 3800) * 70).toFixed(1);
    return { hour: h + "시", volume: v, delay, delayAI: +(delay * AI_ASSUMPTION.delay).toFixed(1) };
  });
}

const ALERT_POOL = [
  { type: "위험", icon: "TriangleAlert", text: "우회전 차량-보행자 경로 겹침 예상 → LED·음성 경고" },
  { type: "주차", icon: "CircleParking", text: "횡단보도 인접 정차 감지 → 인근 주차장 안내" },
  { type: "약자", icon: "Accessibility", text: "휠체어 이용자 감지 → 보행 신호 6초 연장" },
  { type: "정체", icon: "Car", text: "대기행렬 증가 → 녹색 시간 조정 제안" },
  { type: "약자", icon: "PersonStanding", text: "느린 보행자 감지 → 보행 신호 4초 연장" },
  { type: "긴급", icon: "Siren", text: "긴급차량 접근 → 우선 신호 준비" },
  { type: "주차", icon: "CircleParking", text: "소방도로 주변 주차 감지 → 담당자 확인 요청" },
];
