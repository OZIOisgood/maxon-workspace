/*
  Warnings:

  - A unique constraint covering the columns `[email]` on the table `users` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `email` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `password` to the `users` table without a default value. This is not possible if the table is not empty.

*/

-- Add columns with temporary defaults for existing rows
ALTER TABLE "users" ADD COLUMN "email" TEXT;
ALTER TABLE "users" ADD COLUMN "password" TEXT;

-- Update existing rows with placeholder values (users will need to reset passwords)
UPDATE "users" 
SET 
  "email" = CONCAT('user', "id", '@example.com'),
  "password" = '$2b$10$K7L/8Y1Wy6a1qF3LZYJjU.qTvKJAo0mF8YGw2KYJgGqRxHwUo8Kze' -- placeholder hashed password: 'temporary123'
WHERE "email" IS NULL OR "password" IS NULL;

-- Now make the columns required
ALTER TABLE "users" ALTER COLUMN "email" SET NOT NULL;
ALTER TABLE "users" ALTER COLUMN "password" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
