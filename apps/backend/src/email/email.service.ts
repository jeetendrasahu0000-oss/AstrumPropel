import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as nodemailer from 'nodemailer';
import { EmailLog, EmailLogDocument } from '../database/schemas/email.schema';

export type EmailType = EmailLog['emailType'];

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  constructor(
    private readonly config: ConfigService,
    @InjectModel(EmailLog.name) private readonly logModel: Model<EmailLogDocument>,
  ) {}

  private getCredentials() {
    const user =
      this.config.get<string>('SMTP_USER') ||
      this.config.get<string>('EMAIL_USER') ||
      this.config.get<string>('GMAIL_USER') ||
      '';
    const pass =
      this.config.get<string>('SMTP_PASSWORD') ||
      this.config.get<string>('EMAIL_PASS') ||
      this.config.get<string>('GMAIL_APP_PASSWORD') ||
      '';
    const fromEmail =
      this.config.get<string>('SMTP_FROM_EMAIL') || user || 'contact@astrumpropel.com';
    const fromName = this.config.get<string>('SMTP_FROM_NAME') || 'AstrumPropel';
    const adminNotifyTo =
      this.config.get<string>('ADMIN_NOTIFICATION_EMAIL') ||
      this.config.get<string>('CONTACT_NOTIFICATION_TO') ||
      user;

    return { user, pass, fromEmail, fromName, adminNotifyTo };
  }

  getAdminNotificationEmail(): string {
    return this.getCredentials().adminNotifyTo;
  }

  private getSiteUrl(): string {
    return (this.config.get<string>('FRONTEND_URL') || 'https://astrumpropel.com').replace(
      /\/+$/,
      '',
    );
  }

  wrapTemplate(opts: {
    title: string;
    bodyHtml: string;
    ctaLabel?: string;
    ctaUrl?: string;
    unsubscribeUrl?: string;
  }): string {
    const siteUrl = this.getSiteUrl();
    const ctaBlock =
      opts.ctaLabel && opts.ctaUrl
        ? `<div style="margin:28px 0;">
            <a href="${opts.ctaUrl}" style="display:inline-block;background:#00D6A0;color:#020807;text-decoration:none;font-weight:600;font-size:14px;padding:12px 26px;border-radius:999px;">
              ${opts.ctaLabel}
            </a>
          </div>`
        : '';

    const unsubscribeBlock = opts.unsubscribeUrl
      ? `<p style="margin:12px 0 0;font-size:11px;color:#A5B8B1;">
          You received this email because you subscribed to AstrumPropel updates.
          <a href="${opts.unsubscribeUrl}" style="color:#00D6A0;text-decoration:underline;">Unsubscribe</a>
        </p>`
      : '';

    return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#020807;font-family:Outfit,Arial,sans-serif;color:#FFFFFF;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#020807;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#041512;border:1px solid rgba(0,214,160,0.25);border-radius:20px;overflow:hidden;">
          <tr>
            <td style="padding:24px 32px;background:#003F35;border-bottom:1px solid rgba(0,214,160,0.25);">
              <span style="font-size:20px;font-weight:700;letter-spacing:-0.02em;color:#FFFFFF;">Astrum<span style="color:#00D6A0;">Propel</span></span>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;color:#A5B8B1;font-size:14px;line-height:1.65;">
              <h1 style="margin:0 0 16px;font-size:22px;font-weight:600;color:#FFFFFF;">${opts.title}</h1>
              ${opts.bodyHtml}
              ${ctaBlock}
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px;border-top:1px solid rgba(255,255,255,0.08);background:#020807;font-size:12px;color:#A5B8B1;">
              <p style="margin:0;color:#FFFFFF;font-weight:600;">AstrumPropel</p>
              <p style="margin:4px 0 0;">Engineering Tomorrow. Empowering Innovation.</p>
              <p style="margin:4px 0 0;"><a href="${siteUrl}" style="color:#00D6A0;text-decoration:none;">${siteUrl}</a></p>
              ${unsubscribeBlock}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
  }

  async sendEmail(opts: {
    to: string;
    subject: string;
    html: string;
    text?: string;
    emailType: EmailType;
    relatedId?: string;
    replyTo?: string;
  }): Promise<{ sent: boolean; error?: string }> {
    const creds = this.getCredentials();
    const log = await this.logModel.create({
      recipient: opts.to.toLowerCase().trim(),
      subject: opts.subject,
      emailType: opts.emailType,
      relatedId: opts.relatedId,
      status: 'PENDING',
    });

    if (!creds.user || !creds.pass) {
      await this.logModel.findByIdAndUpdate(log._id, {
        $set: { status: 'FAILED', errorMessage: 'SMTP credentials not configured.' },
      });
      return { sent: false, error: 'SMTP credentials not configured.' };
    }

    try {
      const host = this.config.get<string>('SMTP_HOST');
      const port = Number(this.config.get<string>('SMTP_PORT') || 587);

      const transporter = host
        ? nodemailer.createTransport({
            host,
            port,
            secure: port === 465,
            auth: { user: creds.user, pass: creds.pass },
          })
        : nodemailer.createTransport({
            service: 'gmail',
            auth: { user: creds.user, pass: creds.pass },
          });

      await transporter.sendMail({
        from: `"${creds.fromName}" <${creds.fromEmail}>`,
        to: opts.to,
        replyTo: opts.replyTo,
        subject: opts.subject,
        html: opts.html,
        text: opts.text,
      });

      await this.logModel.findByIdAndUpdate(log._id, {
        $set: { status: 'SENT', sentAt: new Date() },
      });

      return { sent: true };
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      this.logger.warn(`Email send failed (${opts.emailType} -> ${opts.to}): ${msg}`);
      await this.logModel.findByIdAndUpdate(log._id, {
        $set: { status: 'FAILED', errorMessage: msg },
      });
      return { sent: false, error: msg };
    }
  }

  async sendInquiryAcknowledgement(data: {
    name: string;
    email: string;
    subject: string;
    inquiryId: string;
  }) {
    const html = this.wrapTemplate({
      title: 'Thank You for Contacting AstrumPropel!',
      bodyHtml: `
        <p style="margin:0 0 12px;">Hello <strong style="color:#FFFFFF;">${data.name}</strong>,</p>
        <p style="margin:0 0 12px;">Thank you for reaching out to AstrumPropel! We have successfully received your inquiry and appreciate your interest in our technology solutions.</p>
        <p style="margin:0 0 16px;">Our team will review your message and get back to you as soon as possible.</p>
        <div style="background:#020807;border:1px solid rgba(0,214,160,0.2);border-radius:12px;padding:16px;">
          <p style="margin:0 0 6px;color:#00D6A0;font-weight:600;font-size:12px;text-transform:uppercase;">Your Inquiry Details</p>
          <p style="margin:4px 0;"><strong style="color:#FFFFFF;">Name:</strong> ${data.name}</p>
          <p style="margin:4px 0;"><strong style="color:#FFFFFF;">Subject:</strong> ${data.subject}</p>
          <p style="margin:4px 0;"><strong style="color:#FFFFFF;">Inquiry Reference:</strong> ${data.inquiryId}</p>
        </div>
        <p style="margin:16px 0 0;">Best Regards,<br/><strong style="color:#FFFFFF;">AstrumPropel Team</strong><br/>Engineering Tomorrow. Empowering Innovation.</p>
      `,
      ctaLabel: 'Visit AstrumPropel',
      ctaUrl: this.getSiteUrl(),
    });

    return this.sendEmail({
      to: data.email,
      subject: 'Thank You for Contacting AstrumPropel!',
      html,
      emailType: 'INQUIRY_ACKNOWLEDGEMENT',
      relatedId: data.inquiryId,
    });
  }

  async sendAdminInquiryNotification(data: {
    inquiryId: string;
    fullName: string;
    email: string;
    phone?: string;
    companyName?: string;
    serviceRequired: string;
    budget?: string;
    message: string;
  }) {
    const adminTo = this.getAdminNotificationEmail();
    if (!adminTo) return { sent: false, error: 'ADMIN_NOTIFICATION_EMAIL not configured.' };

    const adminUrl = `${this.getSiteUrl()}/admin`;
    const html = this.wrapTemplate({
      title: `New Inquiry: ${data.serviceRequired}`,
      bodyHtml: `
        <p style="margin:0 0 12px;"><strong style="color:#FFFFFF;">Name:</strong> ${data.fullName}</p>
        <p style="margin:0 0 6px;"><strong style="color:#FFFFFF;">Email:</strong> ${data.email}</p>
        <p style="margin:0 0 6px;"><strong style="color:#FFFFFF;">Phone:</strong> ${data.phone || 'Not provided'}</p>
        <p style="margin:0 0 6px;"><strong style="color:#FFFFFF;">Company:</strong> ${data.companyName || 'Not provided'}</p>
        <p style="margin:0 0 6px;"><strong style="color:#FFFFFF;">Budget:</strong> ${data.budget || 'Not specified'}</p>
        <p style="margin:12px 0 6px;color:#00D6A0;font-weight:600;">Message:</p>
        <p style="margin:0;background:#020807;border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:12px;color:#FFFFFF;">${data.message}</p>
      `,
      ctaLabel: 'View in Admin Dashboard',
      ctaUrl: adminUrl,
    });

    return this.sendEmail({
      to: adminTo,
      replyTo: data.email,
      subject: `[AstrumPropel Inquiry] ${data.serviceRequired} — ${data.fullName}`,
      html,
      emailType: 'ADMIN_INQUIRY_NOTIFICATION',
      relatedId: data.inquiryId,
    });
  }

  async sendNewsletterWelcome(email: string, unsubscribeToken: string) {
    const unsubscribeUrl = `${this.getSiteUrl()}/unsubscribe?token=${encodeURIComponent(unsubscribeToken)}`;
    const html = this.wrapTemplate({
      title: 'Welcome to AstrumPropel Updates!',
      bodyHtml: `
        <p style="margin:0 0 12px;">Thank you for subscribing to the <strong style="color:#FFFFFF;">AstrumPropel</strong> newsletter.</p>
        <p style="margin:0;">You will receive updates on our latest articles, AI &amp; robotics engineering insights, new services, and major announcements.</p>
      `,
      ctaLabel: 'Explore Our Blog',
      ctaUrl: `${this.getSiteUrl()}/blog`,
      unsubscribeUrl,
    });

    return this.sendEmail({
      to: email,
      subject: 'Welcome to AstrumPropel Newsletter!',
      html,
      emailType: 'NEWSLETTER_WELCOME',
    });
  }

  getEmailLogs() {
    return this.logModel
      .find()
      .sort({ createdAt: -1 })
      .limit(100)
      .lean()
      .exec()
      .then((data) => ({ success: true, data }));
  }
}
