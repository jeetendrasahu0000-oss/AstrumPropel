import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { StoreService } from './store.service';
import {
  CreateStoreInquiryDto,
  CreateStoreProductDto,
  UpdateStoreInquiryDto,
  UpdateStoreProductDto,
} from './dto/store.dto';

@Controller()
export class StoreController {
  constructor(private readonly storeService: StoreService) {}

  // --- Public Store & College Project Endpoints ---

  @Get('store/products')
  async listPublicProducts(
    @Query('category') category?: string,
    @Query('search') search?: string,
  ) {
    const data = await this.storeService.listPublicProducts(category, search);
    return { success: true, data };
  }

  @Get('store/products/:slug')
  async getPublicProduct(@Param('slug') slug: string) {
    const data = await this.storeService.getPublicProductBySlug(slug);
    return { success: true, data };
  }

  @Post('store/inquiries')
  async createInquiry(@Body() dto: CreateStoreInquiryDto) {
    const data = await this.storeService.createInquiry(dto);
    return {
      success: true,
      message: 'Your inquiry has been submitted. Our team will contact you shortly.',
      data,
    };
  }

  // --- Protected Admin Endpoints ---

  @UseGuards(JwtAuthGuard)
  @Get('admin/store/products')
  async listAdminProducts() {
    const data = await this.storeService.listAdminProducts();
    return { success: true, data };
  }

  @UseGuards(JwtAuthGuard)
  @Post('admin/store/products')
  async createProduct(@Body() dto: CreateStoreProductDto) {
    const data = await this.storeService.createProduct(dto);
    return { success: true, data };
  }

  @UseGuards(JwtAuthGuard)
  @Patch('admin/store/products/:id')
  async updateProduct(@Param('id') id: string, @Body() dto: UpdateStoreProductDto) {
    const data = await this.storeService.updateProduct(id, dto);
    return { success: true, data };
  }

  @UseGuards(JwtAuthGuard)
  @Delete('admin/store/products/:id')
  async deleteProduct(@Param('id') id: string) {
    const data = await this.storeService.deleteProduct(id);
    return { success: true, data };
  }

  @UseGuards(JwtAuthGuard)
  @Get('admin/store/inquiries')
  async listAdminInquiries() {
    const data = await this.storeService.listAdminInquiries();
    return { success: true, data };
  }

  @UseGuards(JwtAuthGuard)
  @Patch('admin/store/inquiries/:id')
  async updateInquiryStatus(
    @Param('id') id: string,
    @Body() dto: UpdateStoreInquiryDto,
  ) {
    const data = await this.storeService.updateInquiryStatus(id, dto);
    return { success: true, data };
  }

  @UseGuards(JwtAuthGuard)
  @Delete('admin/store/inquiries/:id')
  async deleteInquiry(@Param('id') id: string) {
    const data = await this.storeService.deleteInquiry(id);
    return { success: true, data };
  }
}
