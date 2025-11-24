import {Controller, Get, Req, Post, Put, Delete, Param, Body, UseGuards,} from '@nestjs/common';
  
import { ShiftService } from '../services/shift.service';
import { ShiftDTO } from '../dtos/shiftListItemDTO.dto';
import { CreateShiftDto, UpdateShiftDto } from '../dtos/shift.dto';
import { ShiftDocument } from '../models/shift.schema';
  
import { Roles } from '../../auth/decorators/roles.decorator';
import { Public } from '../../auth/decorators/public.decorator';
import { AuthGuard } from '../../auth/guards/authentication.guard';
import { authorizationGaurd } from '../../auth/guards/authorization.gaurd';
import { SystemRole } from '../../employee-profile/enums/employee-profile.enums';
  
@Controller('time-management')
export class ShiftController {
    constructor(private readonly shiftService: ShiftService) {}
    
    @Public()
    @Get()
    async getAllShifts(): Promise<ShiftDTO[]> {
      return await this.shiftService.getAllShifts();
    }
  
    @UseGuards(AuthGuard, authorizationGaurd)
    @Roles(SystemRole.SYSTEM_ADMIN, SystemRole.HR_ADMIN, SystemRole.HR_MANAGER)
    @Get(':id')
    async getShift(@Param('id') id: string) {
      return await this.shiftService.getShift(id);
    }
  
    @UseGuards(AuthGuard, authorizationGaurd)
    @Roles(SystemRole.SYSTEM_ADMIN, SystemRole.HR_ADMIN, SystemRole.HR_MANAGER)
    @Get('type/:type')
    async getShiftsByShiftType(@Param('type') type: string) {
      return await this.shiftService.getShiftsByShiftType(type);
    }
  
    @Get('expiring')
    async getAlmostExpiredShifts() {
      return await this.shiftService.getAlmostExpiredShifts(new Date());
    }
  
    @Get('expired')
    async getAllExpiredShifts() {
      return await this.shiftService.getAllExpiredShifts();
    }
  
    @Post()
    @UseGuards(AuthGuard, authorizationGaurd)
    @Roles(SystemRole.SYSTEM_ADMIN, SystemRole.HR_ADMIN)
    async createShift(@Body() dto: CreateShiftDto): Promise<ShiftDocument> {
      return await this.shiftService.createShift(dto);
    }
  
    @Put(':id')
    @UseGuards(AuthGuard, authorizationGaurd)
    @Roles(SystemRole.SYSTEM_ADMIN, SystemRole.HR_ADMIN)
    async updateShift(
      @Param('id') id: string,
      @Body() dto: UpdateShiftDto,
    ): Promise<ShiftDocument> {
      return await this.shiftService.updateShift(id, dto);
    }
  
    @Delete(':id')
    @UseGuards(AuthGuard, authorizationGaurd)
    @Roles(SystemRole.SYSTEM_ADMIN, SystemRole.HR_ADMIN, SystemRole.HR_MANAGER)
    async deleteShift(@Param('id') id: string) {
      return await this.shiftService.deleteShift(id);
    }
}  