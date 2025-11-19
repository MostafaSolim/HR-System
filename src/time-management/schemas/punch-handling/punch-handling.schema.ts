import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";

@Schema()
export class PunchHandling {

} export const PunchHandlingSchema = SchemaFactory.createForClass(PunchHandling);
