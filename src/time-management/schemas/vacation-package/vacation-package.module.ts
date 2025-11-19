import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { VacationPackage, VacationPackageSchema } from './vacation-package.schema';
import { VacationPackageService } from './vacation-package/vacation-package.service';
import { VacationPackageController } from './vacation-package/vacation-package.controller';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: VacationPackage.name, schema: VacationPackageSchema }]),
  ],
  controllers: [VacationPackageController],
  providers: [VacationPackageService],
  exports: [VacationPackageService],
})
export class VacationPackageModule {}