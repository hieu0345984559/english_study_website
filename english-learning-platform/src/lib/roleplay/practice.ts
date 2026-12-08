// Quy tắc ghi lượt nhập vai, chuyển từ ISC backend/app/services/practice.py.
import { ROLEPLAY_STATIONS, type RolePosition } from './stations';

export const POINTS_PER_CORRECT = 25; // mỗi câu học sinh nói/viết khớp 100% với câu mẫu
export const MAX_POINTS = 100;

/** Dấu A/B theo từng gian: stamps[slug] = [đã có vai A, đã có vai B]. */
export type Stamps = Record<string, [boolean, boolean]>;

export type PracticeInput = {
  stationSlug: string;
  role: RolePosition;
  mode: 'roleplay' | 'pair';
  peekCount: number;
  durationSeconds: number | null;
  ownLines: number | null;
  answered: number | null;
  avgScore: number | null;
  micAnswers: number;
  textAnswers: number;
  correctAnswers: number;
};

export type PracticeSessionDto = {
  id: string;
  stationSlug: string;
  stationNameVi: string;
  role: RolePosition;
  mode: string;
  peekCount: number;
  durationSeconds: number | null;
  ownLines: number | null;
  answered: number | null;
  avgScore: number | null;
  correctAnswers: number | null;
  points: number | null;
  completedAt: string;
};

export function pointsFor(correct: number | null | undefined): number | null {
  return correct === null || correct === undefined ? null : Math.min(MAX_POINTS, correct * POINTS_PER_CORRECT);
}

const isInt = (v: unknown, min: number, max: number) =>
  typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max;
const optInt = (v: unknown, min: number, max: number) => v === null || v === undefined || isInt(v, min, max);

/** Kiểm tra dữ liệu app gửi lên. Trả về lỗi tiếng Việt, hoặc dữ liệu đã chuẩn hóa. */
export function parsePracticeInput(body: any): { ok: true; data: PracticeInput } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') return { ok: false, error: 'Dữ liệu không hợp lệ' };
  const station = ROLEPLAY_STATIONS.find((s) => s.slug === body.stationSlug);
  if (!station) return { ok: false, error: 'Không có gian nhập vai này' };
  if (body.role !== 0 && body.role !== 1) return { ok: false, error: 'Vai phải là 0 (A) hoặc 1 (B)' };
  const mode = body.mode === 'pair' ? 'pair' : 'roleplay';
  if (!optInt(body.peekCount, 0, 1000) || !optInt(body.durationSeconds, 0, 24 * 3600)) {
    return { ok: false, error: 'Số lần xem mẫu hoặc thời gian không hợp lệ' };
  }
  const own = station.dialogue.filter((l) => l.role === body.role).length;
  const base = { stationSlug: station.slug, role: body.role as RolePosition, mode, peekCount: body.peekCount ?? 0, durationSeconds: body.durationSeconds ?? null } as const;

  // App cũ không gửi kết quả nói/viết: chỉ ghi dấu.
  if (body.ownLines === null || body.ownLines === undefined || body.answered === null || body.answered === undefined) {
    return { ok: true, data: { ...base, ownLines: null, answered: null, avgScore: null, micAnswers: 0, textAnswers: 0, correctAnswers: 0 } };
  }
  if (!isInt(body.ownLines, 0, 200) || body.ownLines !== own) return { ok: false, error: 'ownLines không khớp với hội thoại của vai' };
  if (!isInt(body.answered, 0, body.ownLines)) return { ok: false, error: 'answered không được lớn hơn ownLines' };
  const mic = body.micAnswers ?? 0, txt = body.textAnswers ?? 0, correct = body.correctAnswers ?? 0;
  if (!isInt(mic, 0, 200) || !isInt(txt, 0, 200) || mic + txt !== body.answered) {
    return { ok: false, error: 'micAnswers + textAnswers phải bằng answered' };
  }
  if (!isInt(correct, 0, body.answered)) return { ok: false, error: 'correctAnswers không được lớn hơn answered' };
  let avg: number | null = null;
  if (body.answered > 0) {
    if (!isInt(body.avgScore, 0, 100)) return { ok: false, error: 'Thiếu avgScore' };
    avg = body.avgScore;
    if (correct && avg! < Math.round((100 * correct) / body.answered)) return { ok: false, error: 'avgScore không khớp với correctAnswers' };
  }
  return { ok: true, data: { ...base, ownLines: body.ownLines, answered: body.answered, avgScore: avg, micAnswers: mic, textAnswers: txt, correctAnswers: correct } };
}

/** Tỉ lệ tự lực cho hồ sơ kỹ năng: bao nhiêu câu của vai học sinh nói mà không cần mở câu mẫu. */
export function independentRateFor(ownLines: number | null, peekCount: number): number {
  if (!ownLines) return 0;
  return Math.round((100 * Math.max(0, ownLines - Math.min(peekCount, ownLines))) / ownLines);
}

export function stampsFrom(rows: { stationSlug: string; role: number }[]): Stamps {
  const active = new Set(ROLEPLAY_STATIONS.map((s) => s.slug));
  const m: Stamps = {};
  for (const r of rows) {
    if (!active.has(r.stationSlug) || (r.role !== 0 && r.role !== 1)) continue;
    (m[r.stationSlug] ??= [false, false])[r.role] = true;
  }
  return m;
}

export const countStamps = (m: Stamps) => Object.values(m).reduce((n, [a, b]) => n + Number(a) + Number(b), 0);
export const totalRoles = () => ROLEPLAY_STATIONS.length * 2;

export function toDto(p: {
  id: string; stationSlug: string; role: number; mode: string; peekCount: number; durationSeconds: number | null;
  ownLines: number | null; answered: number | null; scoreSum: number | null; correctAnswers: number | null; completedAt: Date;
}): PracticeSessionDto {
  const st = ROLEPLAY_STATIONS.find((s) => s.slug === p.stationSlug);
  return {
    id: p.id, stationSlug: p.stationSlug, stationNameVi: st?.nameVi ?? p.stationSlug, role: (p.role === 1 ? 1 : 0),
    mode: p.mode, peekCount: p.peekCount, durationSeconds: p.durationSeconds, ownLines: p.ownLines, answered: p.answered,
    avgScore: p.answered && p.scoreSum !== null ? Math.round(p.scoreSum / p.answered) : null,
    correctAnswers: p.correctAnswers, points: pointsFor(p.correctAnswers), completedAt: p.completedAt.toISOString(),
  };
}

/**
 * Gợi ý gian tiếp theo (phần thích ứng): ưu tiên gian đã có một vai để hoàn thành vai còn lại,
 * sau đó là gian chưa luyện theo thứ tự khu, cuối cùng là gian có điểm khớp trung bình thấp nhất để ôn lại.
 */
export function recommendNext(stamps: Stamps, weakSlugs: string[] = []): { slug: string; role: RolePosition; reason: string } | null {
  for (const s of ROLEPLAY_STATIONS) {
    const m = stamps[s.slug];
    if (m && m[0] !== m[1]) return { slug: s.slug, role: m[0] ? 1 : 0, reason: 'Bạn đã có một vai ở gian này, luyện nốt vai còn lại.' };
  }
  const fresh = ROLEPLAY_STATIONS.find((s) => !stamps[s.slug]);
  if (fresh) return { slug: fresh.slug, role: 1, reason: 'Gian tiếp theo bạn chưa luyện. Bắt đầu bằng vai người sử dụng dịch vụ (B) cho dễ.' };
  const weak = weakSlugs.find((slug) => ROLEPLAY_STATIONS.some((s) => s.slug === slug));
  if (weak) return { slug: weak, role: 0, reason: 'Gian bạn có điểm khớp thấp nhất. Luyện lại để nói chính xác hơn.' };
  return null;
}
