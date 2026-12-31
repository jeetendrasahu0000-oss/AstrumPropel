import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';
import { Media, MediaDocument } from '../database/schemas/media.schema';

@Injectable()
export class CloudinaryService {
  constructor(
    private readonly config: ConfigService,
    @InjectModel(Media.name) private readonly mediaModel: Model<MediaDocument>,
  ) {
    cloudinary.config({
      cloud_name: this.config.get<string>('CLOUDINARY_CLOUD_NAME') || undefined,
      api_key: this.config.get<string>('CLOUDINARY_API_KEY') || undefined,
      api_secret: this.config.get<string>('CLOUDINARY_API_SECRET') || undefined,
      secure: true,
    });
  }

  isConfigured(): boolean {
    return Boolean(
      this.config.get<string>('CLOUDINARY_CLOUD_NAME') &&
        this.config.get<string>('CLOUDINARY_API_KEY') &&
        this.config.get<string>('CLOUDINARY_API_SECRET'),
    );
  }

  getUploadSignature(folder = 'astrumpropel/general') {
    if (!this.isConfigured()) {
      throw new BadRequestException(
        'Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.',
      );
    }
    const timestamp = Math.round(Date.now() / 1000);
    const apiSecret = this.config.get<string>('CLOUDINARY_API_SECRET') || '';
    const signature = cloudinary.utils.api_sign_request({ timestamp, folder }, apiSecret);

    return {
      success: true,
      data: {
        timestamp,
        signature,
        folder,
        cloudName: this.config.get<string>('CLOUDINARY_CLOUD_NAME'),
        apiKey: this.config.get<string>('CLOUDINARY_API_KEY'),
      },
    };
  }

  async saveMediaRecord(payload: {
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
  }) {
    const created = await this.mediaModel.findOneAndUpdate(
      { publicId: payload.publicId },
      { $set: payload },
      { upsert: true, new: true },
    );
    return { success: true, data: created };
  }

  async listMedia(folder?: string, fileType?: string, search?: string) {
    const filter: Record<string, unknown> = {};
    if (folder && folder !== 'all') filter.folder = folder;
    if (fileType && fileType !== 'all') filter.fileType = fileType;
    if (search && search.trim()) {
      filter.fileName = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    }
    const items = await this.mediaModel.find(filter).sort({ createdAt: -1 }).lean().exec();
    return {
      success: true,
      configured: this.isConfigured(),
      data: items,
    };
  }

  async updateAltText(id: string, altText: string) {
    const updated = await this.mediaModel
      .findByIdAndUpdate(id, { $set: { altText } }, { new: true })
      .lean()
      .exec();
    if (!updated) throw new NotFoundException('Media record not found.');
    return { success: true, data: updated };
  }

  async deleteMedia(id: string) {
    const record = await this.mediaModel.findById(id).exec();
    if (!record) throw new NotFoundException('Media record not found.');

    if (this.isConfigured()) {
      await cloudinary.uploader
        .destroy(record.publicId, { resource_type: record.fileType || 'image' })
        .catch(() => null);
    }

    await this.mediaModel.findByIdAndDelete(id).exec();
    return { success: true, data: { deleted: true } };
  }
}
