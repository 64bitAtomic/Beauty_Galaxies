/*
  Warnings:

  - You are about to drop the column `booked_slots` on the `availability` table. All the data in the column will be lost.
  - You are about to drop the column `max_customers` on the `availability` table. All the data in the column will be lost.
  - You are about to drop the `availability_slots` table. If the table is not empty, all the data it contains will be lost.

*/
-- AlterTable
ALTER TABLE `availability` DROP COLUMN `booked_slots`,
    DROP COLUMN `max_customers`;

-- DropTable
DROP TABLE `availability_slots`;

-- CreateTable
CREATE TABLE `time_slots` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `user_id` INTEGER NULL,
    `day_of_week` ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday') NULL,
    `date` DATETIME(3) NULL,
    `start_time` VARCHAR(10) NOT NULL,
    `end_time` VARCHAR(10) NOT NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT true,
    `max_customers` INTEGER NOT NULL DEFAULT 1,
    `booked_count` INTEGER NOT NULL DEFAULT 0,
    `is_blocked` BOOLEAN NOT NULL DEFAULT false,
    `reason` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
