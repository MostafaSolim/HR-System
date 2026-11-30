import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { ScheduleRuleDocument } from '../models/schedule-rule.schema';
import { CreateScheduleRuleDto, UpdateScheduleRuleDto } from '../dto/schedule.dto';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Roles } from "../../auth/decorators/roles.decorator";
import { RolesGuard } from '../../auth';
import { ScheduleRulesService } from './schedule-rules.service';

@ApiBearerAuth()
@UseGuards(RolesGuard)
@Controller('time-management')
export class ScheduleRulesController {
    constructor(private readonly scheduleRulesService: ScheduleRulesService) { }

    @Get('schedule')
    async getAllSchedule(): Promise<ScheduleRuleDocument[]> {
        return await this.scheduleRulesService.getAllSchedule()
    }

    @Roles(SystemRole.HR_MANAGER)
    @Get('schedule/:id')
    async getSchedule(@Param('id') id: string): Promise<ScheduleRuleDocument> {
        return await this.scheduleRulesService.getSchedule(id)
    }

    @Roles(SystemRole.HR_MANAGER)
    @Put('schedule/:id')
    async updateSchedule(@Param('id') id: string, @Body() data: UpdateScheduleRuleDto): Promise<ScheduleRuleDocument> {
        return await this.scheduleRulesService.updateSchedule(id, data);
    }

    @Roles(SystemRole.HR_MANAGER)
    @Post('schedule')
    async createSchedule(@Body() data: CreateScheduleRuleDto): Promise<ScheduleRuleDocument> {
        return await this.scheduleRulesService.createSchedule(data);
    }

    @Roles(SystemRole.HR_MANAGER)
    @Delete('schedule/:id')
    async deleteSchedule(@Param('id') id: string): Promise<ScheduleRuleDocument> {
        return await this.scheduleRulesService.deleteSchedule(id);
    }
}
