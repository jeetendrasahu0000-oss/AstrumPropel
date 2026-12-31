import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTxtService } from './apitxt.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('apitxt')
export class ApiTxtController {
  constructor(private readonly apiTxtService: ApiTxtService) {}

  @UseGuards(JwtAuthGuard)
  @Get('status')
  status() {
    return {
      success: true,
      data: this.apiTxtService.getStatus(),
    };
  }
}
