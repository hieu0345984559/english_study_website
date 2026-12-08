import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { authenticateRequest } from '@/lib/auth';
import { ROLEPLAY_STATIONS } from '@/lib/roleplay/stations';
import { countStamps, pointsFor, stampsFrom, totalRoles } from '@/lib/roleplay/practice';

export const dynamic = 'force-dynamic';

/** Giáo viên xem tiến độ nhập vai của học sinh trong các lớp mình dạy (admin xem mọi lớp). */
export async function GET() {
  const auth = await authenticateRequest(['teacher', 'admin']);
  if (!auth.user) return NextResponse.json({ error: auth.error }, { status: auth.status });
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });
  try {
    const classes = await prisma.classroom.findMany({
      where: auth.user.role === 'admin' ? {} : { teacherId: auth.user.id },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true, name: true, code: true,
        members: { select: { student: { select: { id: true, name: true, email: true } } } },
      },
    });
    const studentIds = Array.from(new Set(classes.flatMap((c) => c.members.map((m) => m.student.id))));
    const practices = studentIds.length
      ? await prisma.rolePlayPractice.findMany({
          where: { userId: { in: studentIds } },
          select: { userId: true, stationSlug: true, role: true, peekCount: true, answered: true, scoreSum: true, correctAnswers: true, completedAt: true },
        })
      : [];
    const byUser = new Map<string, typeof practices>();
    for (const p of practices) byUser.set(p.userId, [...(byUser.get(p.userId) ?? []), p]);

    const stations = ROLEPLAY_STATIONS.map((s) => ({ slug: s.slug, zoneId: s.zoneId, nameVi: s.nameVi, nameEn: s.nameEn }));
    return NextResponse.json({
      stations,
      totalRoles: totalRoles(),
      classes: classes.map((c) => {
        const students = c.members.map(({ student }) => {
          const list = byUser.get(student.id) ?? [];
          const stamps = stampsFrom(list);
          const answered = list.reduce((n, p) => n + (p.answered ?? 0), 0);
          const scoreSum = list.reduce((n, p) => n + (p.scoreSum ?? 0), 0);
          const scored = list.filter((p) => p.correctAnswers !== null);
          const last = list.reduce<Date | null>((d, p) => (!d || p.completedAt > d ? p.completedAt : d), null);
          return {
            id: student.id, name: student.name, email: student.email, stamps,
            totalStamps: countStamps(stamps), sessions: list.length,
            peekCount: list.reduce((n, p) => n + p.peekCount, 0),
            avgMatch: answered ? Math.round(scoreSum / answered) : null,
            avgPoints: scored.length ? Math.round(scored.reduce((n, p) => n + (pointsFor(p.correctAnswers) ?? 0), 0) / scored.length) : null,
            lastPracticeAt: last ? last.toISOString() : null,
          };
        });
        const stationStats = stations.map((s) => {
          let a = 0, b = 0, both = 0;
          for (const st of students) {
            const m = st.stamps[s.slug];
            if (!m) continue;
            if (m[0]) a++;
            if (m[1]) b++;
            if (m[0] && m[1]) both++;
          }
          return { slug: s.slug, a, b, both };
        });
        return { id: c.id, name: c.name, code: c.code, students, stationStats };
      }),
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
