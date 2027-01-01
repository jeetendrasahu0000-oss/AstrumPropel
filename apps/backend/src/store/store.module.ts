import { Module } from '@nestjs/common';
import { EmailModule } from '../email/email.module';
import { StoreController } from './store.controller';
import { StoreService } from './store.service';

@Module({
  imports: [EmailModule],
  controllers: [StoreController],
  providers: [StoreService],
  exports: [StoreService],
})
export class StoreModule {}
