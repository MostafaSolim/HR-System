import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, Types } from 'mongoose';
import { CreateNotificationLogDto, UpdateNotificationLogDto } from '../dto/rules.dto';
import { NotificationLog, NotificationLogDocument } from '../models/notification-log.schema';

@Injectable()
export class NotificationsService {
    constructor(
        @InjectModel(NotificationLog.name) private readonly notificationModel: Model<NotificationLogDocument>,
    ) { }

    async getAllNotification(): Promise<NotificationLogDocument[]> {
        return this.notificationModel.find().exec();
    }

    async getNotification(id: string): Promise<NotificationLogDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Notification Log with id ${id} not found');

        const record = await this.notificationModel.findById(id).exec();
        if (!record)
            throw new NotFoundException('Notification Log with id ${id} not found');

        return record;
    }

    async createNotification(notificationDto: CreateNotificationLogDto) {
        const notification = new this.notificationModel(notificationDto);
        return await notification.save();
    }

    async updateNotification(id: string, data: UpdateNotificationLogDto,): Promise<NotificationLogDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Notification Log with id ${id} not found');

        const updated = await this.notificationModel.findByIdAndUpdate(id, data, {
            new: true,
        });

        if (!updated)
            throw new NotFoundException('Notification Log with id ${id} not found');

        return updated;
    }

    async deleteNotification(id: string): Promise<NotificationLogDocument> {
        if (!mongoose.Types.ObjectId.isValid(id))
            throw new NotFoundException('Notification Log with id ${id} not found');

        const deleted = await this.notificationModel.findByIdAndDelete(id);

        if (!deleted)
            throw new NotFoundException('Notification Log with id ${id} not found');

        return deleted;
    }
}
