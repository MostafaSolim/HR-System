import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import {
  CustomScheduling,
  CustomSchedulingSchema,
} from "./custom-scheduling.schema";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: CustomScheduling.name, schema: CustomSchedulingSchema },
    ]),
  ],
})
export class CustomSchedulingModule {}