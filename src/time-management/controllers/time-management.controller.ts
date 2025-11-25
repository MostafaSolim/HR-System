import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { TimeManagementService } from '../services/time-management.service';
import { CreateHolidayDTO, UpdateHolidayDTO } from '../dtos/attendance.dto';
import { authorizationGaurd } from '../../auth/guards/authorization.gaurd';
import { AuthGuard } from '../../auth/guards/authentication.guard';
import { ShiftManagers } from '../../auth/decorators/roles.decorator';
import { Public } from '../../auth/decorators/public.decorator';
import { ShiftDocument } from '../models/shift.schema';
import { CreateShiftDto, UpdateShiftDto } from '../dtos/shift.dto';
import { ShiftDTO } from '../dtos/shiftListItemDTO.dto';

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

  @Public()
  @Get()
  async getAllShifts(): Promise<ShiftDTO[]> {
  const shifts = await this.timeManagementService.getAllShifts();
    return shifts.map(s => new ShiftDTO(s)); // convert documents → DTOs
  }

  @ShiftManagers()
  @UseGuards(AuthGuard, authorizationGaurd)
  @Get(':id')
  async getShift(@Param('id') id: string) {
    return await this.timeManagementService.getShift(id);
  }
  
  @ShiftManagers()
  @UseGuards(AuthGuard, authorizationGaurd)
  @Get('shifts/type/:type')
  async getShiftsByShiftType(@Param('type') type: string) {
    return await this.timeManagementService.getShiftsByShiftType(type);
  }
  
  @Get('shifts/expiring')
  async getAlmostExpiredShifts() {
    return await this.timeManagementService.getAlmostExpiredShifts(new Date());
  }

  @Get('shifts/expired')
  async getAllExpiredShifts() {
    return await this.timeManagementService.getAllExpiredShifts();
  }
  
  @ShiftManagers()
  @UseGuards(AuthGuard, authorizationGaurd)
  @Post('shifts')
  async createShift(@Body() dto: CreateShiftDto): Promise<ShiftDocument> {
    return await this.timeManagementService.createShift(dto);
  }
  
  @ShiftManagers()
  @UseGuards(AuthGuard, authorizationGaurd)
  @Put('shifts/:id')
  async updateShift(
    @Param('id') id: string,
  @Body() dto: UpdateShiftDto,
  ): Promise<ShiftDocument | null> {
    return await this.timeManagementService.updateShift(id, dto);
  }


  @ShiftManagers()    
  @UseGuards(AuthGuard, authorizationGaurd)
  @Delete('shifts/:id')
  async deleteShift(@Param('id') id: string) {
    return await this.timeManagementService.deleteShift(id);
  }
}
