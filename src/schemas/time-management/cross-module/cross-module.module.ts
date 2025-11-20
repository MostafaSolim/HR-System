import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CrossModule, CrossModuleSchema } from './cross-module.schema';
import { CrossModulesService } from './cross-module/cross-modules.service';
import { CrossModulesController } from './cross-module/cross-modules.controller';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: CrossModule.name, schema: CrossModuleSchema,}]),
    ],
    controllers: [CrossModulesController],
    providers: [CrossModulesService],
    exports: [CrossModulesService],
})
export class RepeatedLatenessModule {}
