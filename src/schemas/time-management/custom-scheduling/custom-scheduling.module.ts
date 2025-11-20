import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import {
  CustomScheduling,
  CustomSchedulingSchema,
} from "./custom-scheduling.schema";
import { CustomSchedulingController } from './custom-scheduling/custom-scheduling.controller';
import { CustomSchedulingService } from './custom-scheduling/custom-scheduling.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: CustomScheduling.name, schema: CustomSchedulingSchema },
    ]),
  ],
  controllers: [CustomSchedulingController],
  providers: [CustomSchedulingService],
  exports: [CustomSchedulingService],
})
export class CustomSchedulingModule {}