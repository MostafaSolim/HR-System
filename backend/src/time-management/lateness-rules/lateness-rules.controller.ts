import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { CreateLatenessRuleDto, UpdateLatenessRuleDto } from '../dto/attendance.dto';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import { ApiBearerAuth } from '@nestjs/swagger';
import { LatenessRuleDocument } from '../models/lateness-rule.schema';
import { Roles } from "../../auth/decorators/roles.decorator";
import { RolesGuard } from '../../auth';
import { LatenessRulesService } from './lateness-rules.service';

@ApiBearerAuth()
@UseGuards(RolesGuard)
@Controller('time-management')
export class LatenessRulesController {
    constructor(private readonly latenessRulesService: LatenessRulesService) { }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD) @Get('/lateness')
    async getAllLateness(): Promise<LatenessRuleDocument[]> {
        return await this.latenessRulesService.getAllLateness();
    }

    @Roles(SystemRole.HR_ADMIN, SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER, SystemRole.DEPARTMENT_HEAD) @Get('lateness/:id')
    async getLateness(@Param('id') id: string): Promise<LatenessRuleDocument> {
        return await this.latenessRulesService.getLateness(id)
    }

    @Roles(SystemRole.HR_MANAGER)
    @Put('lateness/:id')
    async updateLateness(@Param('id') id: string, @Body() data: UpdateLatenessRuleDto): Promise<LatenessRuleDocument> {
        return await this.latenessRulesService.updateLateness(id, data);
    }

    @Post('lateness')
    @Roles(SystemRole.HR_MANAGER)
    async createLateness(@Body() data: CreateLatenessRuleDto): Promise<LatenessRuleDocument> {
        const n = await this.latenessRulesService.createLateness(data);
        return n
    }

    @Delete('lateness/:id')
    @Roles(SystemRole.HR_MANAGER)
    async deleteLateness(@Param('id') id: string): Promise<LatenessRuleDocument> {
        return await this.latenessRulesService.deleteLateness(id);
    }
}
