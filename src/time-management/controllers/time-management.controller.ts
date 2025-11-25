import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { TimeManagementService } from '../services/time-management.service';
import { CreateHolidayDTO, UpdateHolidayDTO } from '../dtos/attendance.dto';

@Controller('time-management')
export class TimeManagementController {
  constructor(private readonly timeManagementService: TimeManagementService) {}

  @Get()
  async getHolidays() {
    return await this.timeManagementService.getHolidays();
  }

  @Get(':id')
  async getHolidayById(@Param('id') id: string) {
    return await this.timeManagementService.getHolidayById(id);
  }

  @Post()
  async createHoliday(@Body() dto: CreateHolidayDTO) {
    return await this.timeManagementService.createHoliday(dto);
  }

  @Put(':id')
  async updateHoliday(
    @Param('id') id: string,
    @Body() dto: UpdateHolidayDTO,
  ) {
    return await this.timeManagementService.updateHoliday(id, dto);
  }

  @Delete(':id')
  async deleteHoliday(@Param('id') id: string) {
    return await this.timeManagementService.deleteHoliday(id);
  }
}
