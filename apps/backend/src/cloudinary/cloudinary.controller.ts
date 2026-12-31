import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { CloudinaryService } from './cloudinary.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('media')
export class CloudinaryController {
  constructor(private readonly cloudinaryService: CloudinaryService) {}

  @Get()
  list(
    @Query('folder') folder?: string,
    @Query('fileType') fileType?: string,
    @Query('search') search?: string,
  ) {
    return this.cloudinaryService.listMedia(folder, fileType, search);
  }

  @Post('signature')
  signature(@Body('folder') folder?: string) {
    return this.cloudinaryService.getUploadSignature(folder);
  }

  @Post()
  save(
    @Body()
    payload: {
      publicId: string;
      url: string;
      secureUrl: string;
      fileName: string;
      fileType?: 'image' | 'video' | 'raw';
      folder?: string;
      width?: number;
      height?: number;
      fileSize?: number;
      altText?: string;
      format?: string;
    },
  ) {
    return this.cloudinaryService.saveMediaRecord(payload);
  }

  @Patch(':id')
  updateAlt(@Param('id') id: string, @Body('altText') altText: string) {
    return this.cloudinaryService.updateAltText(id, altText || '');
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cloudinaryService.deleteMedia(id);
  }
}
