import { Module } from '@nestjs/common';
import { ApiTxtService } from './apitxt.service';
import { ApiTxtController } from './apitxt.controller';

@Module({
  providers: [ApiTxtService],
  controllers: [ApiTxtController],
  exports: [ApiTxtService],
})
export class ApiTxtModule {}
