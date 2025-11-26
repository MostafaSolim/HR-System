import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, NotFoundException } from '@nestjs/common';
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
  @Get('/shifts')
  async getAllShifts(): Promise<ShiftDTO[]> {
  const shifts = await this.timeManagementService.getAllShifts();
    return shifts.map(s => new ShiftDTO(s)); // convert documents → DTOs
  }

  @ShiftManagers()
  @UseGuards(AuthGuard, authorizationGaurd)
  @Get('/shifts/:id')
  async getShift(@Param('id') id: string) {
    return await this.timeManagementService.getShift(id);
  }
  
  @ShiftManagers()
  @UseGuards(AuthGuard, authorizationGaurd)
  @Get('shifts/type/:type')
  async getShiftsByShiftType(@Param('type') type: string) {
    return await this.timeManagementService.getShiftsByShiftType(type);
  }
  
  @ShiftManagers()
  @UseGuards(AuthGuard, authorizationGaurd)
  @Post('/shifts')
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

  @Get('shifts/expiring')
  async getAlmostExpiredShifts() {
    return await this.timeManagementService.getAlmostExpiredShifts(new Date());
  }

  @ShiftManagers()
  @UseGuards(authorizationGaurd,AuthGuard)
  @Get('shifts/expired')
  async getAllExpiredShifts() {
    return await this.timeManagementService.getAllExpiredShifts();
  }

  //As a System Admin/HR Admin
  // I want to assign shifts to employees (individually, by department, or by position)
  // and manage their statuses (Approved, Cancelled, Expired, etc.) so that work schedules are properly maintained and updated.
  
  @ShiftManagers()
  @UseGuards(authorizationGaurd, AuthGuard)
  @Get('/shift-assignments/employee/:id')
  async getShiftByEmployee(@Param('id') id:string){
    return await this.timeManagementService.getShiftByEmployee(id);
  }

  @ShiftManagers()
  @UseGuards(authorizationGaurd, AuthGuard)
  @Get('/shift-assignments/position/:id')
  async getShiftByPosition(@Param('id') id:string){
    return await this.timeManagementService.getShiftByPosition(id);
  }

  @ShiftManagers()
  @UseGuards(authorizationGaurd, AuthGuard)
  @Get('/shift-assignments/department/:id')
  async getShiftByDepartment(@Param('id') id:string){
    return await this.timeManagementService.getShiftByDepartment(id);
  }

  //
  //
  //

  @ShiftManagers()
  @UseGuards(authorizationGaurd, AuthGuard)
  @Put('/shift-assignments/employee/:id')
  async updateShiftByEmployee(@Param('id') id:string){
    return await this.timeManagementService.updateShiftByEmployee(id);
  }

  @ShiftManagers()
  @UseGuards(authorizationGaurd, AuthGuard)
  @Put('/shift-assignments/position/:id')
  async updateShiftByPosition(@Param('id') id:string){
    return await this.timeManagementService.updateShiftByPosition(id);
  }

  @ShiftManagers()
  @UseGuards(authorizationGaurd, AuthGuard)
  @Put('/shift-assignments/department/:id')
  async updateShiftByDepartment(@Param('id') id:string){
    return await this.timeManagementService.updateShiftByDepartment(id);
  }

  //
  //
  //

  @ShiftManagers()
  @UseGuards(authorizationGaurd, AuthGuard)
  @Delete('/shift-assignments/employee/:id')
  async deleteShiftByEmployee(@Param('id') id:string){
    return await this.timeManagementService.deleteShiftByEmployee(id);
  }

  @ShiftManagers()
  @UseGuards(authorizationGaurd, AuthGuard)
  @Delete('/shift-assignments/position/:id')
  async deleteShiftByPosition(@Param('id') id:string){
    return await this.timeManagementService.deleteShiftByPosition(id);
  }

  @ShiftManagers()
  @UseGuards(authorizationGaurd, AuthGuard)
  @Delete('/shift-assignments/department/:id')
  async deleteShiftByDepartment(@Param('id') id:string){
    return await this.timeManagementService.deleteShiftByDepartment(id);
  }

  //
  //
  //

  /*@ShiftManagers()
  @UseGuards(authorizationGaurd, AuthGuard)
  @Delete('/shifts/-assignments/:id')
  async deleteShiftAssignment(@Param('id') id: string) {
  if (!Types.ObjectId.isValid(id)) {
    throw new Error('Invalid assignment ID');
  }
  const deleted = await this.timeManagementService.deleteShiftAssignment(id);
  if (!deleted) {
    throw new NotFoundException(`ShiftAssignment with id ${id} not found`);
  }
  return { success: true, message: 'ShiftAssignment deleted' };
  }*/
}
