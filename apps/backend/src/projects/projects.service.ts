import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Project, ProjectDocument } from '../database/schemas/project.schema';
import { CreateProjectDto, UpdateProjectDto } from './dto/project.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectModel(Project.name) private readonly projectModel: Model<ProjectDocument>,
  ) {}

  async findAllPublished(category?: string) {
    const filter: Record<string, unknown> = { published: true };
    if (category && category !== 'All') filter.category = category;
    const projects = await this.projectModel
      .find(filter)
      .sort({ featured: -1, createdAt: -1 })
      .lean()
      .exec();
    return { success: true, data: projects };
  }

  async findAll() {
    const projects = await this.projectModel
      .find()
      .sort({ featured: -1, createdAt: -1 })
      .lean()
      .exec();
    return { success: true, data: projects };
  }

  async findBySlug(slug: string) {
    const project = await this.projectModel
      .findOne({ slug: slug.toLowerCase(), published: true })
      .lean()
      .exec();
    if (!project) {
      throw new NotFoundException(`Project "${slug}" not found.`);
    }
    return { success: true, data: project };
  }

  async create(dto: CreateProjectDto) {
    const created = await this.projectModel.create(dto);
    return { success: true, data: created };
  }

  async update(id: string, dto: UpdateProjectDto) {
    const updated = await this.projectModel
      .findByIdAndUpdate(id, { $set: dto }, { new: true })
      .lean()
      .exec();
    if (!updated) {
      throw new NotFoundException('Project not found.');
    }
    return { success: true, data: updated };
  }

  async remove(id: string) {
    await this.projectModel.findByIdAndDelete(id).exec();
    return { success: true, data: { deleted: true } };
  }
}
