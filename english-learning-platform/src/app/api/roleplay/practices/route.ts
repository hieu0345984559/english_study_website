import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { authenticateRequest } from '@/lib/auth';
import { findStation } from '@/lib/roleplay/stations';
import { countStamps, independentRateFor, parsePracticeInput, stampsFrom } from '@/lib/roleplay/practice';

/**
 * Ghi một lượt nhập vai đã hoàn thành (đóng dấu A hoặc B).
 * Mỗi lượt cũng thành một bằng chứng kỹ năng Speaking trong LessonAttempt để trang Tiến độ tính vào.
 * Điểm khớp từ nhận dạng giọng nói chỉ đo mức nói lại đúng câu mẫu, nên ghi là "completion_only",
 * không tự đổi thành điểm năng lực Speaking (giống quy ước hiện có: Speaking cần đánh giá riêng).
 */
export async function POST(request: Request) {
  const auth = await authenticateRequest(['student', 'admin']);
  if (!auth.user) return NextResponse.json({ error: auth.error }, { status: auth.status });
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const userId = auth.user.id;

  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Dữ liệu không hợp lệ' }, { status: 400 }); }
  const parsed = parsePracticeInput(body);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const d = parsed.data;
  const station = findStation(d.stationSlug)!;
  const letter = d.role === 0 ? 'A' : 'B';
  const roleName = station.roles.find((r) => r.position === d.role)?.nameVi ?? `Vai ${letter}`;

  try {
    const existing = await prisma.rolePlayPractice.findFirst({
      where: { userId, stationSlug: d.stationSlug, role: d.role }, select: { id: true },
    });
    const practice = await prisma.$transaction(async (tx) => {
      const p = await tx.rolePlayPractice.create({
        data: {
          userId, stationSlug: d.stationSlug, role: d.role, mode: d.mode, peekCount: d.peekCount,
          durationSeconds: d.durationSeconds, ownLines: d.ownLines, answered: d.answered,
          scoreSum: d.answered !== null && d.avgScore !== null ? d.avgScore * d.answered : d.answered === 0 ? 0 : null,
          micAnswers: d.ownLines === null ? null : d.micAnswers,
          textAnswers: d.ownLines === null ? null : d.textAnswers,
          correctAnswers: d.ownLines === null ? null : d.correctAnswers,
        },
      });
      await tx.lessonAttempt.create({
        data: {
          id: `roleplay-${p.id}`, userId, lessonId: `roleplay:${d.stationSlug}:${letter}`,
          lessonTitle: `Nhập vai: ${station.nameVi} – vai ${letter} (${roleName})`,
          skill: 'speaking', score: null, total: Math.max(1, d.ownLines ?? 1), percentage: null,
          independentRate: independentRateFor(d.ownLines, d.peekCount),
          assessmentStatus: 'completion_only', completedAt: p.completedAt,
        },
      });
      return p;
    });
    const rows = await prisma.rolePlayPractice.findMany({
      where: { userId }, distinct: ['stationSlug', 'role'], select: { stationSlug: true, role: true },
    });
    const stamps = stampsFrom(rows);
    return NextResponse.json({
      sessionId: practice.id, stationSlug: d.stationSlug, role: d.role, newStamp: !existing,
      stationStamps: stamps[d.stationSlug] ?? [false, false], totalStamps: countStamps(stamps),
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
