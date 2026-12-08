import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { authenticateRequest } from '@/lib/auth';
import { countStamps, recommendNext, stampsFrom, toDto, totalRoles } from '@/lib/roleplay/practice';

export const dynamic = 'force-dynamic';

/** Tiến độ nhập vai của học sinh đang đăng nhập: dấu A/B, lịch sử gần đây, gợi ý gian tiếp theo. */
export async function GET() {
  const auth = await authenticateRequest(['student', 'admin']);
  if (!auth.user) return NextResponse.json({ error: auth.error }, { status: auth.status });
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });
  try {
    const [grouped, recent, total] = await Promise.all([
      prisma.rolePlayPractice.groupBy({
        by: ['stationSlug', 'role'],
        where: { userId: auth.user.id },
        _sum: { scoreSum: true, answered: true },
      }),
      prisma.rolePlayPractice.findMany({
        where: { userId: auth.user.id },
        orderBy: { completedAt: 'desc' },
        take: 20,
      }),
      prisma.rolePlayPractice.count({ where: { userId: auth.user.id } }),
    ]);
    const stamps = stampsFrom(grouped);
    // Gian có % khớp trung bình thấp nhất (chỉ tính lượt có nói/viết) để gợi ý ôn lại
    const bySlug = new Map<string, { sum: number; n: number }>();
    for (const g of grouped) {
      const n = g._sum.answered ?? 0;
      if (!n) continue;
      const cur = bySlug.get(g.stationSlug) ?? { sum: 0, n: 0 };
      bySlug.set(g.stationSlug, { sum: cur.sum + (g._sum.scoreSum ?? 0), n: cur.n + n });
    }
    const weak = Array.from(bySlug.entries()).sort((a, b) => a[1].sum / a[1].n - b[1].sum / b[1].n).map(([slug]) => slug);
    return NextResponse.json({
      stamps,
      totalStamps: countStamps(stamps),
      totalRoles: totalRoles(),
      totalSessions: total,
      history: recent.map(toDto),
      recommendation: recommendNext(stamps, weak),
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
