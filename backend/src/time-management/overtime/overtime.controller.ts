import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import { OvertimeRuleDocument } from '../models/overtime-rule.schema';
import { CreateOvertimeRuleDto, UpdateOvertimeRuleDto } from '../dto/rules.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Roles } from "../../auth/decorators/roles.decorator";
import { RolesGuard } from '../../auth';
import { OvertimeService } from './overtime.service';

@ApiBearerAuth()
@UseGuards(RolesGuard)
@Controller('time-management')
export class OvertimeController {
    constructor(private readonly overtimeService: OvertimeService) { }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.PAYROLL_SPECIALIST, SystemRole.DEPARTMENT_HEAD)
    @Get('/overtime')
    async getAllOvertimeRule(): Promise<OvertimeRuleDocument[]> {
        return await this.overtimeService.getAllOvertimeRule();
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.PAYROLL_SPECIALIST, SystemRole.DEPARTMENT_HEAD)
    @Get('overtime/:id')
    async getOvertimeRule(@Param('id') id: string): Promise<OvertimeRuleDocument> {
        return await this.overtimeService.getOvertimeRule(id)
    }

    @Roles(SystemRole.HR_MANAGER)
    @Put('overtime/:id')
    async updateOvertimeRule(@Param('id') id: string, @Body() data: UpdateOvertimeRuleDto): Promise<OvertimeRuleDocument> {
        return await this.overtimeService.updateOvertimeRule(id, data);
    }

    @Roles(SystemRole.HR_MANAGER)
    @Post('overtime')
    async createOvertimeRule(@Body() data: CreateOvertimeRuleDto): Promise<OvertimeRuleDocument> {
        const n = await this.overtimeService.createOvertimeRule(data);
        return n
    }

    @Roles(SystemRole.HR_MANAGER)
    @Delete('overtime/:id')
    async deleteOvertimeRule(@Param('id') id: string): Promise<OvertimeRuleDocument> {
        return await this.overtimeService.deleteOvertimeRule(id);
    }
}
