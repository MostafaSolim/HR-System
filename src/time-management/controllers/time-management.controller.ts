import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { TimeManagementService } from '../services/time-management.service';
import { CreateHolidayDTO, UpdateHolidayDTO } from '../dtos/attendance.dto';

@Controller('time-management')
export class TimeManagementController {
  constructor(private readonly timeManagementService: TimeManagementService) {}

  @Get('/holidays')
  async getHolidays() {
    return await this.timeManagementService.getHolidays();
  }

  @Get('/holidays/:id')
  async getHolidayById(@Param('id') id: string) {
    return await this.timeManagementService.getHolidayById(id);
  }

  @Post('/holidays')
  async createHoliday(@Body() dto: CreateHolidayDTO) {
    return await this.timeManagementService.createHoliday(dto);
  }

  @Put('/holidays/:id')
  async updateHoliday(
    @Param('id') id: string,
    @Body() dto: UpdateHolidayDTO,
  ) {
    return await this.timeManagementService.updateHoliday(id, dto);
  }

  @Delete('/holidays/:id')
  async deleteHoliday(@Param('id') id: string) {
    return await this.timeManagementService.deleteHoliday(id);
  }
}
