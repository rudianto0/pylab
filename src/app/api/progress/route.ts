import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { lessonProgress, savedWorkspaces, userBadges, users } from "@/db/schema";
import { getServerSession } from "@/lib/auth";

export async function GET() {
  const session = await getServerSession();
  const db = getDb();
  if (!session || !db) {
    return NextResponse.json({ synced: false }, { status: 401 });
  }

  const [userRow] = await db.select().from(users).where(eq(users.id, session.userId));
  if (!userRow || !userRow.isActive) {
    return NextResponse.json({ synced: false }, { status: 403 });
  }

  const progressRows = await db
    .select()
    .from(lessonProgress)
    .where(eq(lessonProgress.userId, session.userId));
  const badgeRows = await db
    .select()
    .from(userBadges)
    .where(eq(userBadges.userId, session.userId));
  const workspaceRows = await db
    .select()
    .from(savedWorkspaces)
    .where(eq(savedWorkspaces.userId, session.userId));

  const completedLessons: Record<
    string,
    {
      materialRead: boolean;
      quizPassed: boolean;
      quizScore: number;
      status: "not_started" | "reading" | "quiz" | "practicing" | "completed";
      hintsUsed: number;
      completedAt?: string;
    }
  > = {};

  for (const row of progressRows) {
    completedLessons[row.lessonSlug] = {
      materialRead: row.materialRead,
      quizPassed: row.quizPassed,
      quizScore: row.quizScore,
      status: row.status as "not_started" | "reading" | "quiz" | "practicing" | "completed",
      hintsUsed: row.hintsUsed,
      completedAt: row.completedAt?.toISOString(),
    };
  }

  const savedCode: Record<string, string> = {};
  for (const row of workspaceRows) {
    savedCode[row.lessonSlug] = row.content;
  }

  return NextResponse.json({
    synced: true,
    totalXp: userRow.totalXp,
    streakIntensity: userRow.streakIntensity,
    dailyXpGoal: userRow.dailyXpGoal,
    todayXp: userRow.todayXp,
    currentStreak: userRow.currentStreak,
    longestStreak: userRow.longestStreak,
    lastActiveDate: userRow.lastActiveDate,
    lastStreakDate: userRow.lastStreakDate,
    completedLessons,
    earnedBadges: badgeRows.map((b) => b.badgeCode),
    savedCode,
  });
}

export async function POST(req: Request) {
  const session = await getServerSession();
  const db = getDb();
  if (!session || !db) {
    return NextResponse.json({ synced: false }, { status: 401 });
  }

  const [userRow] = await db.select().from(users).where(eq(users.id, session.userId));
  if (!userRow || !userRow.isActive) {
    return NextResponse.json({ synced: false }, { status: 403 });
  }

  const body = await req.json();
  const {
    totalXp,
    streakIntensity,
    dailyXpGoal,
    todayXp,
    currentStreak,
    longestStreak,
    lastActiveDate,
    lastStreakDate,
    completedLessons,
    earnedBadges,
    savedCode,
  } = body;

  await db
    .update(users)
    .set({
      totalXp: totalXp ?? userRow.totalXp,
      streakIntensity: streakIntensity ?? userRow.streakIntensity,
      dailyXpGoal: dailyXpGoal ?? userRow.dailyXpGoal,
      todayXp: todayXp ?? userRow.todayXp,
      currentStreak: currentStreak ?? userRow.currentStreak,
      longestStreak: longestStreak ?? userRow.longestStreak,
      lastActiveDate: lastActiveDate ?? userRow.lastActiveDate,
      lastStreakDate: lastStreakDate ?? userRow.lastStreakDate,
      updatedAt: new Date(),
    })
    .where(eq(users.id, session.userId));

  if (completedLessons) {
    for (const [slug, info] of Object.entries(
      completedLessons as Record<
        string,
        {
          materialRead?: boolean;
          quizPassed?: boolean;
          quizScore?: number;
          status?: string;
          hintsUsed?: number;
          completedAt?: string;
        }
      >
    )) {
      const phaseId = `phase-${slug.split("-")[0]}`;
      await db
        .insert(lessonProgress)
        .values({
          userId: session.userId,
          phaseId,
          lessonSlug: slug,
          materialRead: info.materialRead ?? false,
          quizPassed: info.quizPassed ?? false,
          quizScore: info.quizScore ?? 0,
          status: info.status ?? "not_started",
          hintsUsed: info.hintsUsed ?? 0,
          completedAt: info.completedAt ? new Date(info.completedAt) : null,
        })
        .onConflictDoUpdate({
          target: [lessonProgress.userId, lessonProgress.lessonSlug],
          set: {
            materialRead: info.materialRead ?? false,
            quizPassed: info.quizPassed ?? false,
            quizScore: info.quizScore ?? 0,
            status: info.status ?? "not_started",
            hintsUsed: info.hintsUsed ?? 0,
            completedAt: info.completedAt ? new Date(info.completedAt) : null,
          },
        });
    }
  }

  if (Array.isArray(earnedBadges)) {
    for (const badgeCode of earnedBadges) {
      await db
        .insert(userBadges)
        .values({ userId: session.userId, badgeCode })
        .onConflictDoNothing();
    }
  }

  if (savedCode) {
    for (const [lessonSlug, content] of Object.entries(savedCode as Record<string, string>)) {
      await db
        .insert(savedWorkspaces)
        .values({ userId: session.userId, lessonSlug, content })
        .onConflictDoUpdate({
          target: [savedWorkspaces.userId, savedWorkspaces.lessonSlug],
          set: { content, updatedAt: new Date() },
        });
    }
  }

  return NextResponse.json({ synced: true });
}
