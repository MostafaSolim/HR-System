import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
    import { Types, Schema as MongooseSchema } from "mongoose";

    @Schema()
    export class AuditLog {
        @Prop({ ref: "Employee" })
        actorId?: Types.ObjectId;

        @Prop({ required: true })
        action: string;

        @Prop()
        targetCollection: string;

        @Prop({ ref: "Employee" })
        targetId: MongooseSchema.Types.ObjectId;

        @Prop()
        before: MongooseSchema.Types.Mixed;

        @Prop()
        after: MongooseSchema.Types.Mixed;

        @Prop({ default: Date.now })
        timestamp: Date;

        @Prop()
        notes: string;
    }

    export const AuditLogSchema = SchemaFactory.createForClass(AuditLog);