import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Cron, CronExpression } from '@nestjs/schedule';
import { Model, Types } from 'mongoose';
import {
  BlogAuthor,
  BlogAuthorDocument,
  BlogCategory,
  BlogCategoryDocument,
  BlogComment,
  BlogCommentDocument,
  BlogPost,
  BlogPostDocument,
  BlogTag,
  BlogTagDocument,
  BlogView,
  BlogViewDocument,
} from '../database/schemas/blog.schema';

@Injectable()
export class BlogService {
  private readonly logger = new Logger(BlogService.name);

  constructor(
    @InjectModel(BlogPost.name) private readonly postModel: Model<BlogPostDocument>,
    @InjectModel(BlogCategory.name) private readonly categoryModel: Model<BlogCategoryDocument>,
    @InjectModel(BlogTag.name) private readonly tagModel: Model<BlogTagDocument>,
    @InjectModel(BlogAuthor.name) private readonly authorModel: Model<BlogAuthorDocument>,
    @InjectModel(BlogComment.name) private readonly commentModel: Model<BlogCommentDocument>,
    @InjectModel(BlogView.name) private readonly viewModel: Model<BlogViewDocument>,
  ) {}

  private estimateReadingTime(html: string): number {
    const plain = html.replace(/<[^>]+>/g, ' ').trim();
    const words = plain ? plain.split(/\s+/).length : 0;
    return Math.max(1, Math.ceil(words / 200));
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async publishScheduledPosts() {
    const now = new Date();
    const res = await this.postModel
      .updateMany(
        { status: 'SCHEDULED', scheduledFor: { $lte: now } },
        { $set: { status: 'PUBLISHED', publishedAt: now } },
      )
      .exec();
    if (res.modifiedCount > 0) {
      this.logger.log(`Auto-published ${res.modifiedCount} scheduled blog post(s).`);
    }
  }

  async listPublished(query: { category?: string; search?: string; tag?: string; page?: number; limit?: number }) {
    const page = Math.max(1, Number(query.page || 1));
    const limit = Math.min(50, Math.max(1, Number(query.limit || 9)));
    const filter: Record<string, unknown> = { status: 'PUBLISHED' };

    if (query.category && query.category !== 'all') {
      const cat = await this.categoryModel.findOne({ slug: query.category.toLowerCase() }).lean().exec();
      if (cat) filter.category = cat._id;
    }

    if (query.tag) {
      const tag = await this.tagModel.findOne({ slug: query.tag.toLowerCase() }).lean().exec();
      if (tag) filter.tags = tag._id;
    }

    if (query.search && query.search.trim()) {
      const regex = new RegExp(query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ title: regex }, { excerpt: regex }, { content: regex }];
    }

    const [items, total] = await Promise.all([
      this.postModel
        .find(filter)
        .populate('category', 'name slug')
        .populate('tags', 'name slug')
        .populate('author', 'name slug role avatarUrl')
        .sort({ featured: -1, publishedAt: -1, createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean()
        .exec(),
      this.postModel.countDocuments(filter).exec(),
    ]);

    return {
      success: true,
      data: items,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    };
  }

  async listAllAdmin() {
    const items = await this.postModel
      .find()
      .populate('category', 'name slug')
      .populate('author', 'name slug')
      .sort({ createdAt: -1 })
      .lean()
      .exec();
    return { success: true, data: items };
  }

  async getBySlug(
    slug: string,
    includeDraft = false,
  ): Promise<{ success: boolean; data: Record<string, unknown> }> {
    const filter: Record<string, unknown> = { slug: slug.toLowerCase() };
    if (!includeDraft) filter.status = 'PUBLISHED';

    const post = await this.postModel
      .findOne(filter)
      .populate('category', 'name slug')
      .populate('tags', 'name slug')
      .populate('author', 'name slug role bio avatarUrl socials')
      .lean()
      .exec();

    if (!post) throw new NotFoundException(`Blog post "${slug}" not found.`);

    if (!includeDraft) {
      const day = new Date().toISOString().slice(0, 10);
      await Promise.all([
        this.postModel.findByIdAndUpdate(post._id, { $inc: { views: 1 } }).exec(),
        this.viewModel
          .findOneAndUpdate(
            { postId: post._id, day },
            { $inc: { count: 1 } },
            { upsert: true },
          )
          .exec(),
      ]);
    }

    const comments = await this.commentModel
      .find({ postId: post._id, approved: true })
      .sort({ createdAt: -1 })
      .select('name content createdAt')
      .lean()
      .exec();

    const related = await this.postModel
      .find({
        _id: { $ne: post._id },
        status: 'PUBLISHED',
        ...(post.category ? { category: (post.category as unknown as { _id: Types.ObjectId })._id } : {}),
      })
      .select('slug title excerpt featuredImage featuredImageAlt publishedAt readingTimeMinutes')
      .limit(3)
      .lean()
      .exec();

    return { success: true, data: { ...post, comments, related } };
  }

  async createPost(payload: Record<string, unknown>) {
    const content = String(payload.content || '');
    const status = (payload.status as 'DRAFT' | 'PUBLISHED' | 'SCHEDULED') || 'DRAFT';
    const created = await this.postModel.create({
      ...payload,
      readingTimeMinutes: this.estimateReadingTime(content),
      publishedAt: status === 'PUBLISHED' ? new Date() : undefined,
    });
    return { success: true, data: created };
  }

  async updatePost(id: string, payload: Record<string, unknown>) {
    const updateData: Record<string, unknown> = { ...payload };
    if (typeof payload.content === 'string') {
      updateData.readingTimeMinutes = this.estimateReadingTime(payload.content);
    }
    if (payload.status === 'PUBLISHED' && !payload.publishedAt) {
      updateData.publishedAt = new Date();
    }
    const updated = await this.postModel
      .findByIdAndUpdate(id, { $set: updateData }, { new: true })
      .lean()
      .exec();
    if (!updated) throw new NotFoundException('Blog post not found.');
    return { success: true, data: updated };
  }

  async deletePost(id: string) {
    await this.postModel.findByIdAndDelete(id).exec();
    return { success: true, data: { deleted: true } };
  }

  async getCategories() {
    const items = await this.categoryModel.find({ active: true }).sort({ name: 1 }).lean().exec();
    return { success: true, data: items };
  }

  async createCategory(payload: { name: string; slug: string; description?: string }) {
    const created = await this.categoryModel.create(payload);
    return { success: true, data: created };
  }

  async deleteCategory(id: string) {
    await this.categoryModel.findByIdAndDelete(id).exec();
    return { success: true, data: { deleted: true } };
  }

  async getTags() {
    const items = await this.tagModel.find().sort({ name: 1 }).lean().exec();
    return { success: true, data: items };
  }

  async createTag(payload: { name: string; slug: string }) {
    const created = await this.tagModel.create(payload);
    return { success: true, data: created };
  }

  async getAuthors() {
    const items = await this.authorModel.find().sort({ name: 1 }).lean().exec();
    return { success: true, data: items };
  }

  async createComment(payload: { postId: string; name: string; email: string; content: string }) {
    const created = await this.commentModel.create({
      postId: new Types.ObjectId(payload.postId),
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      content: payload.content.trim(),
      approved: false,
    });
    return {
      success: true,
      data: { id: String(created._id) },
      message: 'Comment submitted for moderation.',
    };
  }

  async listCommentsAdmin() {
    const items = await this.commentModel
      .find()
      .populate('postId', 'title slug')
      .sort({ createdAt: -1 })
      .lean()
      .exec();
    return { success: true, data: items };
  }

  async approveComment(id: string) {
    const updated = await this.commentModel
      .findByIdAndUpdate(id, { $set: { approved: true } }, { new: true })
      .lean()
      .exec();
    if (!updated) throw new NotFoundException('Comment not found.');
    return { success: true, data: updated };
  }

  async deleteComment(id: string) {
    await this.commentModel.findByIdAndDelete(id).exec();
    return { success: true, data: { deleted: true } };
  }

  async getAnalytics() {
    const [publishedCount, draftCount, scheduledCount, topPosts, totalViewsAgg] = await Promise.all([
      this.postModel.countDocuments({ status: 'PUBLISHED' }).exec(),
      this.postModel.countDocuments({ status: 'DRAFT' }).exec(),
      this.postModel.countDocuments({ status: 'SCHEDULED' }).exec(),
      this.postModel
        .find({ status: 'PUBLISHED' })
        .sort({ views: -1 })
        .limit(5)
        .select('title slug views publishedAt')
        .lean()
        .exec(),
      this.postModel
        .aggregate([{ $group: { _id: null, total: { $sum: '$views' } } }])
        .exec(),
    ]);

    return {
      success: true,
      data: {
        publishedCount,
        draftCount,
        scheduledCount,
        totalViews: totalViewsAgg[0]?.total ?? 0,
        topPosts,
      },
    };
  }
}
