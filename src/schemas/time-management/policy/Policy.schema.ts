import {Prop, Schema, SchemaFactory} from "@nestjs/mongoose";
import {Types} from "mongoose";

@Schema()
class Overtime {
    @Prop({ default: true })
    enabled!: boolean;

    @Prop({ default: true })
    approvalRequired!: boolean;

    @Prop({ default: 1.5 })
    rateMultiplier!: number;

    @Prop({default:4})
    maxDailyHours!: number;
}

@Schema()
class Lateness {
    @Prop({default:5})
    gracePeriodMinutes!: number;

    @Prop({default:0})
    penaltyPerMinute!: number;

    @Prop({default:0})
    penaltyCapPerDay!: number;

    @Prop({default:30})
    repeatedLatenessWindowDays!: number;

    @Prop({default:3})
    repeatedLatenessThreshold!: number;
}

@Schema()
class WeekendWork {
    @Prop({ default: true })
    enabled!: boolean;

    @Prop({ default: true })
    approvalRequired!: boolean;

    @Prop({ default: 2 })
    rateMultiplier!: number;
}

@Schema()
class Escalation {
    @Prop({ default: true })
    enabled!: boolean;

    @Prop({ default: 48 })
    escalateAfterHours!: number;
}

@Schema()
export class Policy{
    @Prop({required: true})
    name: string;

    @Prop()
    description: string;

    @Prop({ type: Overtime })
    overtime: Overtime;

    @Prop({ type: Lateness })
    lateness: Lateness;

    @Prop({ type: WeekendWork })
    weekendWork: WeekendWork;

    @Prop({ type: Escalation })
    escalation: Escalation;

    @Prop({ ref: "Employee", required: true })
    createdBy: Types.ObjectId;
} export const PolicySchema = SchemaFactory.createForClass(Policy);
