import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import { CreateNotificationLogDto, UpdateNotificationLogDto } from '../dto/rules.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Roles } from "../../auth/decorators/roles.decorator";
import { NotificationLogDocument } from '../models/notification-log.schema';
import { RolesGuard } from '../../auth';
import { NotificationsService } from './notifications.service';

@ApiBearerAuth()
@UseGuards(RolesGuard)
@Controller('time-management')
export class NotificationsController {
    constructor(private readonly notificationsService: NotificationsService) { }

    @Get('/notification')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    async getAllNotification(): Promise<NotificationLogDocument[]> {
        return await this.notificationsService.getAllNotification();
    }

    @Get('notification/:id')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    async getNotification(@Param('id') id: string): Promise<NotificationLogDocument> {
        return await this.notificationsService.getNotification(id)
    }

    @Put('notification/:id')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    async updateNotification(@Param('id') id: string, @Body() data: UpdateNotificationLogDto): Promise<NotificationLogDocument> {
        return await this.notificationsService.updateNotification(id, data);
    }

    @Post('notification')
    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    async createNotification(@Body() data: CreateNotificationLogDto): Promise<NotificationLogDocument> {
        const n = await this.notificationsService.createNotification(data);
        return n
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.DEPARTMENT_HEAD)
    @Delete('notification/:id')
    async deleteNotification(@Param('id') id: string): Promise<NotificationLogDocument> {
        return await this.notificationsService.deleteNotification(id);
    }
}
