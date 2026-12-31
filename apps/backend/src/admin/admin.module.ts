import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { ServicesModule } from '../services/services.module';
import { ProjectsModule } from '../projects/projects.module';
import { ApiTxtModule } from '../apitxt/apitxt.module';
import { CloudinaryModule } from '../cloudinary/cloudinary.module';

@Module({
  imports: [ServicesModule, ProjectsModule, ApiTxtModule, CloudinaryModule],
  controllers: [AdminController],
})
export class AdminModule {}
