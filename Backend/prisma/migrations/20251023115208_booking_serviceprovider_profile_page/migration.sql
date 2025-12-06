-- AddForeignKey
ALTER TABLE `Booking` ADD CONSTRAINT `Booking_serviceProviderId_fkey` FOREIGN KEY (`serviceProviderId`) REFERENCES `serviceproviderprofilepage`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
