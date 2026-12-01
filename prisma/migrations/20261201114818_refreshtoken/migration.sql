-- AlterTable
ALTER TABLE "users" ADD COLUMN "refreshToken" TEXT;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_userRatings" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "userId" INTEGER NOT NULL,
    "posterId" INTEGER NOT NULL,
    "numStars" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "userRatings_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "userRatings_posterId_fkey" FOREIGN KEY ("posterId") REFERENCES "posters" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_userRatings" ("createdAt", "id", "numStars", "posterId", "userId") SELECT "createdAt", "id", "numStars", "posterId", "userId" FROM "userRatings";
DROP TABLE "userRatings";
ALTER TABLE "new_userRatings" RENAME TO "userRatings";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
