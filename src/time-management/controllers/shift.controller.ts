import { Controller, Get } from '@nestjs/common';
import { ShiftService } from './shift.service';
import { ShiftDTO } from './shift.dto';

@Controller('time-management')
export class ShiftController {
    constructor(private readonly shiftService: ShiftService) {}

    @Get()
    async getAllShifts(): Promise<ShiftDTO[]> {
        return this.shiftService.getAllShifts();
    }

    @Get('id')
    async getShift(){

    }

    @Get()
    async getShiftsByShiftType(){
        return this.shiftService.getShiftsByShiftType();
    }

    
}
