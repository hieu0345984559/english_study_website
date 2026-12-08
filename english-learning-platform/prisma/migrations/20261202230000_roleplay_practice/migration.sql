-- SQLite local migration. Additive: adds role-play practice history (ISC integration); no existing data changes.
CREATE TABLE "RolePlayPractice" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "stationSlug" TEXT NOT NULL,
  "role" INTEGER NOT NULL,
  "mode" TEXT NOT NULL DEFAULT 'roleplay',
  "peekCount" INTEGER NOT NULL DEFAULT 0,
  "durationSeconds" INTEGER,
  "ownLines" INTEGER,
  "answered" INTEGER,
  "scoreSum" INTEGER,
  "micAnswers" INTEGER,
  "textAnswers" INTEGER,
  "correctAnswers" INTEGER,
  "completedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "RolePlayPractice_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX "RolePlayPractice_userId_stationSlug_role_idx" ON "RolePlayPractice"("userId", "stationSlug", "role");
CREATE INDEX "RolePlayPractice_stationSlug_idx" ON "RolePlayPractice"("stationSlug");
