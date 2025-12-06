-- AlterTable
ALTER TABLE `availability` ADD COLUMN `booked_slots` INTEGER NULL DEFAULT 0,
    ADD COLUMN `is_active` BOOLEAN NULL DEFAULT true,
    ADD COLUMN `max_customers` INTEGER NULL DEFAULT 1;

-- CreateTable
CREATE TABLE `availability_slots` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `user_id` INTEGER NULL,
    `date` DATETIME(3) NOT NULL,
    `start_time` VARCHAR(10) NULL,
    `end_time` VARCHAR(10) NULL,
    `is_blocked` BOOLEAN NULL DEFAULT false,
    `reason` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
