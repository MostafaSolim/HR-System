import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { Types } from 'mongoose';


export class OvertimeRuleDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsBoolean()
  @IsOptional()
  active?: boolean;

  @IsBoolean()
  @IsOptional()
  approved?: boolean;
}

export class CreateOvertimeRuleDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;
}

export class UpdateOvertimeRuleDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsBoolean()
  active?: boolean;

  @IsOptional()
  @IsBoolean()
  approved?: boolean;
}

//
//
//

export class CreateNotificationLogDto {
  @ApiProperty({
    description: 'Recipient employee profile ID',
    example: '507f1f77bcf86cd799439011',
  })
  @IsNotEmpty()
  to: Types.ObjectId;

  @ApiProperty({
    description: 'Notification type',
    example: 'PASSWORD_RESET',
  })
  @IsNotEmpty()
  @IsString()
  type: string;

  @ApiProperty({
    description: 'Notification message',
    example: 'Your password has been reset successfully',
    required: false,
  })
  @IsOptional()
  @IsString()
  message?: string;
}

export class UpdateNotificationLogDto {
  @ApiProperty({
    description: 'Recipient employee profile ID',
    example: '507f1f77bcf86cd799439011',
    required: false,
  })
  @IsOptional()
  to?: Types.ObjectId;

  @ApiProperty({
    description: 'Notification type',
    example: 'PASSWORD_RESET',
    required: false,
  })
  @IsOptional()
  @IsString()
  type?: string;

  @ApiProperty({
    description: 'Notification message',
    example: 'Your password has been reset successfully',
    required: false,
  })
  @IsOptional()
  @IsString()
  message?: string;
}

export class NotificationLogDto {
  @ApiProperty({
    description: 'Notification log ID',
    example: '507f1f77bcf86cd799439012',
  })
  id: Types.ObjectId;

  @ApiProperty({
    description: 'Recipient employee profile ID',
    example: '507f1f77bcf86cd799439011',
  })
  to: Types.ObjectId;

  @ApiProperty({
    description: 'Notification type',
    example: 'PASSWORD_RESET',
  })
  type: string;

  @ApiProperty({
    description: 'Notification message',
    example: 'Your password has been reset successfully',
    required: false,
  })
  message?: string;

  @ApiProperty({
    description: 'Created timestamp',
    example: '2024-01-01T00:00:00.000Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Updated timestamp',
    example: '2024-01-01T00:00:00.000Z',
  })
  updatedAt: Date;
}
