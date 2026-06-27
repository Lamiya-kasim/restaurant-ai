/*
  Warnings:

  - You are about to drop the column `available` on the `MenuItem` table. All the data in the column will be lost.
  - You are about to drop the column `image` on the `MenuItem` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "MenuItem" DROP COLUMN "available",
DROP COLUMN "image",
ADD COLUMN     "imageUrl" TEXT,
ADD COLUMN     "isRecommended" BOOLEAN NOT NULL DEFAULT false;
