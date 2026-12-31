import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Service, ServiceDocument } from '../database/schemas/service.schema';
import { CreateServiceDto, UpdateServiceDto } from './dto/service.dto';

@Injectable()
export class ServicesService {
  constructor(
    @InjectModel(Service.name) private readonly serviceModel: Model<ServiceDocument>,
  ) {}

  async findAllPublished() {
    const services = await this.serviceModel
      .find({ published: true })
      .sort({ order: 1 })
      .lean()
      .exec();
    return { success: true, data: services };
  }

  async findAll() {
    const services = await this.serviceModel.find().sort({ order: 1 }).lean().exec();
    return { success: true, data: services };
  }

  async findBySlug(slug: string) {
    const service = await this.serviceModel
      .findOne({ slug: slug.toLowerCase(), published: true })
      .lean()
      .exec();
    if (!service) {
      throw new NotFoundException(`Service "${slug}" not found.`);
    }
    return { success: true, data: service };
  }

  async create(dto: CreateServiceDto) {
    const created = await this.serviceModel.create(dto);
    return { success: true, data: created };
  }

  async update(id: string, dto: UpdateServiceDto) {
    const updated = await this.serviceModel
      .findByIdAndUpdate(id, { $set: dto }, { new: true })
      .lean()
      .exec();
    if (!updated) {
      throw new NotFoundException('Service not found.');
    }
    return { success: true, data: updated };
  }

  async remove(id: string) {
    await this.serviceModel.findByIdAndDelete(id).exec();
    return { success: true, data: { deleted: true } };
  }
}
