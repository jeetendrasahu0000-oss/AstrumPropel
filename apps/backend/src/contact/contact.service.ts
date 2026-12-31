import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';
import { Model } from 'mongoose';
import { ContactInquiry, ContactInquiryDocument } from '../database/schemas/business.schema';
import { CreateContactDto } from './dto/create-contact.dto';
import { EmailService } from '../email/email.service';

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  constructor(
    @InjectModel(ContactInquiry.name) private readonly inquiryModel: Model<ContactInquiryDocument>,
    private readonly config: ConfigService,
    private readonly emailService: EmailService,
  ) {}

  async submit(dto: CreateContactDto) {
    if (dto.website && dto.website.trim().length > 0) {
      return {
        success: true,
        data: { accepted: true },
        message: 'Thank you. Your inquiry has been received.',
      };
    }

    const inquiry = await this.inquiryModel.create({
      fullName: dto.fullName.trim(),
      email: dto.email.trim().toLowerCase(),
      phone: dto.phone?.trim(),
      companyName: dto.companyName?.trim(),
      serviceRequired: dto.serviceRequired.trim(),
      budget: dto.budget?.trim(),
      message: dto.message.trim(),
    });

    const inquiryId = String(inquiry._id);

    // Send Web3Forms + Customer Thank-You Acknowledgement + Admin Notification asynchronously in parallel
    const [web3formsSynced, customerAck, adminNotify] = await Promise.all([
      this.forwardToWeb3Forms(dto),
      this.emailService.sendInquiryAcknowledgement({
        name: dto.fullName.trim(),
        email: dto.email.trim().toLowerCase(),
        subject: dto.serviceRequired.trim(),
        inquiryId,
      }),
      this.emailService.sendAdminInquiryNotification({
        inquiryId,
        fullName: dto.fullName.trim(),
        email: dto.email.trim().toLowerCase(),
        phone: dto.phone?.trim(),
        companyName: dto.companyName?.trim(),
        serviceRequired: dto.serviceRequired.trim(),
        budget: dto.budget?.trim(),
        message: dto.message.trim(),
      }),
    ]);

    const emailNotified = Boolean(customerAck.sent || adminNotify.sent);

    if (web3formsSynced || emailNotified) {
      await this.inquiryModel.findByIdAndUpdate(inquiry._id, {
        $set: { web3formsSynced, emailNotified },
      });
    }

    return {
      success: true,
      data: {
        id: inquiryId,
        web3formsSynced,
        customerEmailSent: customerAck.sent,
        adminEmailSent: adminNotify.sent,
      },
      message: 'Thank you for contacting AstrumPropel. Our team will review your inquiry shortly.',
    };
  }

  private async forwardToWeb3Forms(dto: CreateContactDto): Promise<boolean> {
    const accessKey = this.config.get<string>('WEB3FORMS_ACCESS_KEY');
    if (!accessKey || !accessKey.trim()) return false;

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New AstrumPropel Inquiry: ${dto.serviceRequired}`,
          from_name: 'AstrumPropel Website',
          name: dto.fullName,
          email: dto.email,
          phone: dto.phone || 'Not provided',
          company: dto.companyName || 'Not provided',
          service: dto.serviceRequired,
          budget: dto.budget || 'Not specified',
          message: dto.message,
        }),
      });
      const result = (await response.json().catch(() => null)) as { success?: boolean } | null;
      return Boolean(response.ok && result?.success);
    } catch (error) {
      this.logger.warn(
        `Web3Forms forwarding failed: ${error instanceof Error ? error.message : String(error)}`,
      );
      return false;
    }
  }
}
