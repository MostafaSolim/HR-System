import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MissingPunchService } from './missing-punch/missing-punch.service';
import {MissingPunchController} from "./missing-punch/missing-punch.controller";
import {MissingPunch, MissingPunchSchema} from "./missing-punch.schema";

@Module({
    imports: [
        MongooseModule.forFeature([{ name: MissingPunch.name, schema: MissingPunchSchema }]),
    ],
    controllers: [MissingPunchController],
    providers: [MissingPunchService],
    exports: [MissingPunchService],
}) export class MissingPunchModule {}