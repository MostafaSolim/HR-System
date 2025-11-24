import { Controller, Get, Req, Post, Put, Delete, Param } from '@nestjs/common';
import { TimeManagementService } from '../services/time-management.service';
import { ShiftDTO } from '../dtos/shiftListItemDTO.dto';
import { CreateShiftDto } from '../dtos/shift.dto';
import { ShiftDocument,Shift } from '../models/shift.schema';

@Controller('time-management')
export class TimeManagementController {
    constructor(private readonly TimeManagementService: TimeManagementService) {}

    @Get()
    async getHolidayById(){
        let r = await this.TimeManagementService.findAll();
        return r;
    }

    @Get('id')
    async getHolidays(){
        const deletedHoliday = await this.TimeManagementService.findById(id);
        return deletedHoliday;
    }

    @Post()
    async createHoliday(){
        const deletedHoliday = await this.TimeManagementService.create(id);
        return deletedHoliday;
    }

    @Put('id')
    async updateHoliday(){
        const deletedHoliday = await this.TimeManagementService.update(id);
        return deletedHoliday;
    }

    @Delete('id')
    async deleteHoliday(){
        const deletedHoliday = await this.TimeManagementService.delete(id);
        return deletedHoliday;
    }
}
