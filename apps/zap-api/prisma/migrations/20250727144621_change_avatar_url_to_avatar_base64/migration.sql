/*
  Warnings:

  - You are about to drop the column `avatarUrl` on the `users` table. All the data in the column will be lost.

*/
-- Step 1: Add the new avatar column
ALTER TABLE "users" ADD COLUMN "avatar" TEXT;

-- Step 2: Set avatar to NULL for all users (since we're changing from URL to base64)
-- Users will need to re-upload their profile pictures

-- Step 3: Drop the old avatarUrl column
ALTER TABLE "users" DROP COLUMN "avatarUrl";
