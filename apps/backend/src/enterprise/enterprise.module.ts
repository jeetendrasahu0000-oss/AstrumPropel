import { Module } from '@nestjs/common';
import { EnterpriseService } from './enterprise.service';
import { EnterpriseController } from './enterprise.controller';
import { CloudinaryModule } from '../cloudinary/cloudinary.module';
import { ApiTxtModule } from '../apitxt/apitxt.module';

@Module({
  imports: [CloudinaryModule, ApiTxtModule],
  providers: [EnterpriseService],
  controllers: [EnterpriseController],
  exports: [EnterpriseService],
})
export class EnterpriseModule {}
