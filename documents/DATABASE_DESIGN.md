# Database Design — MongoDB & Mongoose

- **Engine:** MongoDB 7+
- **Local URI:** `mongodb://127.0.0.1:27017/astrumpropel`
- **ODM:** Mongoose via `@nestjs/mongoose`
- **Schema Location:** `apps/backend/src/database/schemas/`

All collections enable `timestamps: true` (`createdAt`, `updatedAt`).

## Collections Reference

| Collection | Mongoose Model | Key Fields | Indexes / Constraints |
|---|---|---|---|
| `admin_users` | `AdminUser` | `email`, `name`, `passwordHash`, `role`, `active`, `refreshTokenHash`, `lastLoginAt` | `email` unique |
| `services` | `Service` | `order`, `slug`, `title`, `shortDescription`, `fullDescription`, `iconKey`, `features[]`, `benefits[]`, `deliverables[]`, `faqs[]`, `seo`, `published` | `slug` unique; `{ published, order }` |
| `projects` | `Project` | `slug`, `title`, `category`, `summary`, `description`, `challenge`, `solution`, `technologies[]`, `gallery[]`, `isDemo`, `featured`, `published` | `slug` unique; `{ published, category, featured }` |
| `pages` | `Page` | `slug`, `title`, `description`, `status`, `sections[]`, `seo`, `publishedAt`, `scheduledFor` | `slug` unique; `{ status, slug }` |
| `page_revisions` | `PageRevision` | `pageId` (ref `Page`), `version`, `title`, `sections[]`, `savedBy` | `pageId` indexed |
| `website_settings` | `WebsiteSettings` | `key` (`"global"`), `company`, `theme`, `homepage`, `navigation`, `footer`, `seo` | `key` unique |
| `navigation_menus` | `NavigationMenu` | `location`, `items[]` | `location` unique |
| `blog_categories` | `BlogCategory` | `slug`, `name`, `description`, `active` | `slug` unique |
| `blog_tags` | `BlogTag` | `slug`, `name` | `slug` unique |
| `blog_authors` | `BlogAuthor` | `name`, `slug`, `role`, `bio`, `avatarUrl`, `socials` | `slug` unique |
| `blog_posts` | `BlogPost` | `slug`, `title`, `excerpt`, `content`, `category` (ref), `tags[]` (ref), `author` (ref), `status`, `views`, `readingTimeMinutes`, `publishedAt`, `scheduledFor`, `seo` | `slug` unique; text index on `title/excerpt/content`; `{ status, publishedAt }` |
| `blog_comments` | `BlogComment` | `postId` (ref `BlogPost`), `name`, `email`, `content`, `approved` | `postId`, `approved` indexed |
| `blog_views` | `BlogView` | `postId` (ref `BlogPost`), `day` (`YYYY-MM-DD`), `count` | `{ postId, day }` unique aggregate |
| `media` | `Media` | `publicId`, `url`, `secureUrl`, `fileName`, `fileType`, `folder`, `width`, `height`, `fileSize`, `altText`, `format` | `publicId` unique; `folder`, `createdAt` |
| `testimonials` | `Testimonial` | `name`, `role`, `company`, `quote`, `avatarUrl`, `published` | `published` defaults `false` |
| `contact_inquiries` | `ContactInquiry` | `fullName`, `email`, `phone`, `companyName`, `serviceRequired`, `budget`, `message`, `status`, `web3formsSynced`, `emailNotified` | `status`, `createdAt` |
| `newsletter_subscribers` | `NewsletterSubscriber` | `email`, `active`, `unsubscribedAt` | `email` unique |
| `customers` | `Customer` | `name`, `email`, `phone`, `company`, `status`, `notes` | `email` indexed |
| `quotations` | `Quotation` | `quoteNumber`, `customerId` (ref), `clientName`, `clientEmail`, `title`, `amount`, `currency`, `status` | `quoteNumber` unique |
| `support_tickets` | `SupportTicket` | `ticketNumber`, `subject`, `email`, `message`, `priority`, `status` | `ticketNumber` unique |
| `careers` | `Career` | `title`, `slug`, `department`, `location`, `employmentType`, `description`, `published` | `slug` unique |
| `job_applications` | `JobApplication` | `careerId` (ref `Career`), `applicantName`, `email`, `portfolioUrl`, `resumeUrl`, `status` | `careerId` ref |
| `redirects` | `Redirect` | `fromPath`, `toPath`, `statusCode`, `active` | `fromPath` unique |
| `activity_logs` | `ActivityLog` | `actorEmail`, `action`, `entity`, `entityId`, `metadata` | `createdAt` |
| `leads` | `Lead` | `name`, `email`, `phone`, `company`, `source`, `stage`, `estimatedValue`, `currency` | `stage` indexed |
| `invoices` | `Invoice` | `invoiceNumber`, `clientName`, `clientEmail`, `lineItems[]`, `totalAmount`, `status`, `dueDate` | `invoiceNumber` unique; `status` indexed |
| `appointments` | `Appointment` | `name`, `email`, `phone`, `topic`, `scheduledAt`, `status`, `notes` | `status` indexed |
| `knowledge_base` | `KnowledgeBaseArticle` | `slug`, `title`, `category`, `content`, `published` | `slug` unique; text index |
| `notifications` | `Notification` | `title`, `message`, `level`, `read` | `read` indexed |
| `security_events` | `SecurityEvent` | `eventType`, `description`, `actorEmail`, `metadata` | — |
| `backup_records` | `BackupRecord` | `label`, `status`, `location`, `notes` | — |
