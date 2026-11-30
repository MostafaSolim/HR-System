import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { CreateShiftTypeDto, UpdateShiftTypeDto } from '../dto/shift.dto';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
import { ShiftTypeDocument } from '../models/shift-type.schema';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Roles } from "../../auth/decorators/roles.decorator";
import { RolesGuard } from '../../auth';
import { ShiftTypesService } from './shift-types.service';

@ApiBearerAuth()
@UseGuards(RolesGuard)
@Controller('time-management')
export class ShiftTypesController {
    constructor(private readonly shiftTypesService: ShiftTypesService) { }

    @Get('/shift-type')
    async getAllShiftTypes(): Promise<ShiftTypeDocument[]> {
        return await this.shiftTypesService.getAllShiftTypes();
    }

    @Get('/shift-type/:id')
    async getShiftType(@Param('id') id: string): Promise<ShiftTypeDocument> {
        return await this.shiftTypesService.getShiftType(id);
    }

    @Roles(SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER)
    @Post('/shift-type')
    async createShiftType(@Body() dto: CreateShiftTypeDto): Promise<ShiftTypeDocument> {
        return await this.shiftTypesService.createShiftType(dto);
    }

    @Roles(SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER)
    @Put('/shift-type/:id')
    async updateShiftType(@Param('id') id: string, @Body() data: UpdateShiftTypeDto): Promise<ShiftTypeDocument> {
        return await this.shiftTypesService.updateShiftType(id, data);
    }

    @Roles(SystemRole.SYSTEM_ADMIN, SystemRole.HR_MANAGER)
    @Delete('/shift-type/:id')
    async deleteShiftType(@Param('id') id: string): Promise<ShiftTypeDocument> {
        return await this.shiftTypesService.deleteShiftType(id);
    }
}
