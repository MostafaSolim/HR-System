import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { TimeManagementService } from '../time-management/time-management.service';
import { Logger } from '@nestjs/common';

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);
    const logger = new Logger('ManualTrigger');

    try {
        const service = app.get(TimeManagementService);
        logger.log('Manually triggering attendance correction escalation...');

        await service.handleAttendanceCorrectionEscalation();

        logger.log('Trigger complete.');
    } catch (error) {
        logger.error('Error triggering escalation:', error);
    } finally {
        await app.close();
    }
}

bootstrap();
