import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  ProductOrderInquiry,
  ProductOrderInquiryDocument,
  StoreProduct,
  StoreProductDocument,
} from '../database/schemas/store.schema';
import { EmailService } from '../email/email.service';
import {
  CreateStoreInquiryDto,
  CreateStoreProductDto,
  UpdateStoreInquiryDto,
  UpdateStoreProductDto,
} from './dto/store.dto';

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

@Injectable()
export class StoreService {
  private readonly logger = new Logger(StoreService.name);

  constructor(
    @InjectModel(StoreProduct.name)
    private readonly productModel: Model<StoreProductDocument>,
    @InjectModel(ProductOrderInquiry.name)
    private readonly inquiryModel: Model<ProductOrderInquiryDocument>,
    private readonly emailService: EmailService,
  ) {}

  async listPublicProducts(category?: string, search?: string) {
    const filter: Record<string, unknown> = { published: true };
    if (category && category !== 'All') {
      filter.category = category;
    }
    if (search && search.trim()) {
      const re = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ title: re }, { shortDescription: re }, { category: re }];
    }
    return this.productModel.find(filter).sort({ featured: -1, order: 1, createdAt: -1 }).lean().exec();
  }

  async getPublicProductBySlug(slug: string) {
    const product = await this.productModel.findOne({ slug: slug.toLowerCase(), published: true }).lean().exec();
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async listAdminProducts() {
    return this.productModel.find().sort({ order: 1, createdAt: -1 }).lean().exec();
  }

  async createProduct(dto: CreateStoreProductDto) {
    const slug = toSlug(dto.slug || dto.title);
    const created = await this.productModel.create({
      ...dto,
      slug,
      price: dto.isCustomPrice ? null : dto.price ?? null,
    });
    return created.toObject();
  }

  async updateProduct(id: string, dto: UpdateStoreProductDto) {
    const update: Record<string, unknown> = { ...dto };
    if (dto.slug) update.slug = toSlug(dto.slug);
    if (dto.isCustomPrice === true) update.price = null;
    const updated = await this.productModel
      .findByIdAndUpdate(id, update, { new: true })
      .lean()
      .exec();
    if (!updated) throw new NotFoundException('Product not found');
    return updated;
  }

  async deleteProduct(id: string) {
    const deleted = await this.productModel.findByIdAndDelete(id).lean().exec();
    if (!deleted) throw new NotFoundException('Product not found');
    return { deleted: true, id };
  }

  async createInquiry(dto: CreateStoreInquiryDto) {
    const inquiry = await this.inquiryModel.create({
      productId: dto.productId || '',
      productTitle:
        dto.productTitle ||
        (dto.inquiryType === 'COLLEGE_PROJECT'
          ? 'Engineering College Project Support'
          : 'Custom Robotics / Hardware Inquiry'),
      customerName: dto.customerName.trim(),
      customerEmail: dto.customerEmail.trim().toLowerCase(),
      customerPhone: dto.customerPhone.trim(),
      collegeOrCompany: dto.collegeOrCompany?.trim() || '',
      quantity: dto.quantity || 1,
      budgetOrNotes: dto.budgetOrNotes?.trim() || '',
      inquiryType: dto.inquiryType || 'PRODUCT_PURCHASE',
      status: 'NEW',
    });

    // Fire-and-forget email notifications (never block user submission)
    this.notifyInquiry(inquiry.toObject()).catch((err) => {
      this.logger.warn(`Store inquiry email warning: ${err instanceof Error ? err.message : String(err)}`);
    });

    return inquiry.toObject();
  }

  private async notifyInquiry(inquiry: ProductOrderInquiry & { _id?: unknown }) {
    const label =
      inquiry.inquiryType === 'COLLEGE_PROJECT'
        ? 'College Project Inquiry'
        : 'Product Order Inquiry';

    const customerHtml = this.emailService.wrapTemplate({
      title: `Thank You, ${inquiry.customerName}!`,
      bodyHtml: `
        <p>We received your <strong>${label}</strong> for <strong>${inquiry.productTitle}</strong>.</p>
        <p>Our engineering & sales team will review your requirements and contact you shortly via email or phone (<strong>${inquiry.customerPhone}</strong>).</p>
        <p style="margin-top:16px;"><strong>Reference ID:</strong> ${String(inquiry._id ?? '')}<br/>
        <strong>Quantity:</strong> ${inquiry.quantity}<br/>
        ${inquiry.collegeOrCompany ? `<strong>College / Organization:</strong> ${inquiry.collegeOrCompany}<br/>` : ''}
        ${inquiry.budgetOrNotes ? `<strong>Notes:</strong> ${inquiry.budgetOrNotes}` : ''}</p>
      `,
      ctaLabel: 'Visit AstrumPropel',
      ctaUrl: 'https://astrumpropel.com/store',
    });

    await this.emailService.sendEmail({
      to: inquiry.customerEmail,
      subject: `AstrumPropel — We Received Your ${label}`,
      html: customerHtml,
      emailType: 'INQUIRY_ACKNOWLEDGEMENT',
      relatedId: String(inquiry._id ?? ''),
    });

    const adminTo = this.emailService.getAdminNotificationEmail();
    if (adminTo) {
      const adminHtml = this.emailService.wrapTemplate({
        title: `New ${label}`,
        bodyHtml: `
          <p><strong>Item:</strong> ${inquiry.productTitle}</p>
          <p><strong>Name:</strong> ${inquiry.customerName}</p>
          <p><strong>Email:</strong> ${inquiry.customerEmail}</p>
          <p><strong>Phone:</strong> ${inquiry.customerPhone}</p>
          <p><strong>Quantity:</strong> ${inquiry.quantity}</p>
          <p><strong>College / Company:</strong> ${inquiry.collegeOrCompany || '—'}</p>
          <p><strong>Notes / Budget:</strong> ${inquiry.budgetOrNotes || '—'}</p>
        `,
        ctaLabel: 'Open Admin Dashboard',
        ctaUrl: 'https://astrumpropel.com/admin',
      });
      await this.emailService.sendEmail({
        to: adminTo,
        subject: `[AstrumPropel] New ${label}: ${inquiry.productTitle}`,
        html: adminHtml,
        emailType: 'ADMIN_INQUIRY_NOTIFICATION',
        relatedId: String(inquiry._id ?? ''),
        replyTo: inquiry.customerEmail,
      });
    }
  }

  async listAdminInquiries() {
    return this.inquiryModel.find().sort({ createdAt: -1 }).lean().exec();
  }

  async updateInquiryStatus(id: string, dto: UpdateStoreInquiryDto) {
    const updated = await this.inquiryModel
      .findByIdAndUpdate(id, { status: dto.status }, { new: true })
      .lean()
      .exec();
    if (!updated) throw new NotFoundException('Inquiry not found');
    return updated;
  }

  async deleteInquiry(id: string) {
    const deleted = await this.inquiryModel.findByIdAndDelete(id).lean().exec();
    if (!deleted) throw new NotFoundException('Inquiry not found');
    return { deleted: true, id };
  }
}
