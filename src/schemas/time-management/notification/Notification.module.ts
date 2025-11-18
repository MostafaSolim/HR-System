// File: `backend/src/schemas/time-management/notification/notification.module.ts`
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
    Notification,
    NotificationSchema,
    Holiday,
    HolidaySchema,
} from './Notification.schema';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Notification.name, schema: NotificationSchema },
            { name: Holiday.name, schema: HolidaySchema },
        ]),
    ],
    exports: [MongooseModule],
})
export class NotificationModule {}