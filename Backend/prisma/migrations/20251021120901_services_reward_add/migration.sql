-- CreateTable
CREATE TABLE `ServiceReward` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `providerId` INTEGER NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `description` VARCHAR(191) NULL,
    `rewardType` ENUM('SEASONAL', 'LIMIT') NOT NULL,
    `discountType` ENUM('SAR', 'PERCENTAGE') NOT NULL,
    `discountValue` DOUBLE NOT NULL,
    `minBookingAmount` DOUBLE NULL,
    `startDate` DATETIME(3) NULL,
    `endDate` DATETIME(3) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `ServiceReward_providerId_title_key`(`providerId`, `title`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `ServiceReward` ADD CONSTRAINT `ServiceReward_providerId_fkey` FOREIGN KEY (`providerId`) REFERENCES `serviceprovider`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
