import {
  pgTable,
  uuid,
  text,
  integer,
  boolean,
  timestamp,
  date,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  username: text("username").notNull().unique(),
  displayName: text("display_name").notNull(),
  passwordHash: text("password_hash").notNull(),
  recoveryCodeHash: text("recovery_code_hash"),
  role: text("role").default("user").notNull(), // "admin" | "user"
  isActive: boolean("is_active").default(true).notNull(),
  preferredTheme: text("preferred_theme").default("light").notNull(),
  totalXp: integer("total_xp").default(0).notNull(),
  streakIntensity: text("streak_intensity").default("regular").notNull(),
  dailyXpGoal: integer("daily_xp_goal").default(60).notNull(),
  todayXp: integer("today_xp").default(0).notNull(),
  currentStreak: integer("current_streak").default(0).notNull(),
  longestStreak: integer("longest_streak").default(0).notNull(),
  lastActiveDate: date("last_active_date"),
  lastStreakDate: date("last_streak_date"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const lessonProgress = pgTable(
  "lesson_progress",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    phaseId: text("phase_id").notNull(),
    lessonSlug: text("lesson_slug").notNull(),
    materialRead: boolean("material_read").default(false).notNull(),
    quizPassed: boolean("quiz_passed").default(false).notNull(),
    quizScore: integer("quiz_score").default(0).notNull(),
    status: text("status").default("not_started").notNull(), // not_started | reading | quiz | practicing | completed
    hintsUsed: integer("hints_used").default(0).notNull(),
    completedAt: timestamp("completed_at"),
  },
  (table) => [uniqueIndex("user_lesson_idx").on(table.userId, table.lessonSlug)]
);

export const savedWorkspaces = pgTable(
  "saved_workspaces",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    lessonSlug: text("lesson_slug").notNull(),
    workspaceType: text("workspace_type").default("python_code").notNull(),
    content: text("content").notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [uniqueIndex("user_workspace_idx").on(table.userId, table.lessonSlug)]
);

export const userBadges = pgTable(
  "user_badges",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    badgeCode: text("badge_code").notNull(),
    earnedAt: timestamp("earned_at").defaultNow().notNull(),
  },
  (table) => [uniqueIndex("user_badge_idx").on(table.userId, table.badgeCode)]
);

export const userNotes = pgTable(
  "user_notes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    lessonSlug: text("lesson_slug").notNull(),
    noteMarkdown: text("note_markdown").notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [uniqueIndex("user_note_idx").on(table.userId, table.lessonSlug)]
);
