import {Prop, Schema} from "@nestjs/mongoose";

@Schema()
export class AuditLog {
    @Prop({ref: "Employee"})
    actorId?: Types.ObjectId;

    @Prop({required: true})
    action: string;

    @Prop()
    targetCollection: string;

    @Prop({ref: "Employee"})
    targetId: Types.ObjectId;

    @Prop()
    before: Types.Mixed;

    @Prop()
    after: Types.Mixed;

    @Prop({default: Date.now})
    timestamp: Date;

    @Prop()
    notes: string
} export const AuditLogSchema = SchemaFactory.createForClass(AuditLog);