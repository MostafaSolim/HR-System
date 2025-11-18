import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import {
    Policy,
    PolicySchema
} from "./policy.schema";

@Module({
    imports: [
        MongooseModule.forFeature([
            {
                name: Policy.name,
                schema: PolicySchema
            }
        ])
    ],
    exports: [MongooseModule]
})
export class PolicyModule {}
