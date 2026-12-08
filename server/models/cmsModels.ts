import mongoose, { Schema } from 'mongoose';

// 6. BlogPosts
const blogPostSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    titleNote: { type: String, trim: true, default: '' },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true, index: true },
    category: { type: String, trim: true, default: 'Solar Guides', index: true },
    categoryId: { type: Schema.Types.ObjectId, ref: 'BlogCategory' },
    excerpt: { type: String, trim: true, default: '' },
    content: { type: String, trim: true, default: '' },
    sections: [
      {
        heading: { type: String, trim: true },
        body: { type: String, trim: true },
      },
    ],
    featuredImage: { type: String, trim: true, default: '' },
    author: { type: String, trim: true, default: 'Satya Solar Solution Editorial' },
    readTime: { type: String, trim: true, default: '5 min read' },
    status: {
      type: String,
      enum: ['draft', 'published', 'scheduled'],
      default: 'draft',
      index: true,
    },
    statusLabel: { type: String, trim: true, default: 'Draft' },
    scheduledFor: { type: Date },
    publishedAt: { type: Date },
    isFeatured: { type: Boolean, default: false, index: true },
    seoTitle: { type: String, trim: true, default: '' },
    seoDescription: { type: String, trim: true, default: '' },
    disclaimer: { type: String, trim: true, default: '' },
    relatedSlugs: [{ type: String, trim: true }],
  },
  { timestamps: true },
);
blogPostSchema.index({ title: 'text', excerpt: 'text', content: 'text' });

// 7. BlogCategories
const blogCategorySchema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    description: { type: String, trim: true, default: '' },
  },
  { timestamps: true },
);

// 8. Pages (Page management, Warranty, Legal, Homepage editable sections, SEO)
const pageSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true, index: true },
    pageType: {
      type: String,
      enum: ['standard', 'homepage', 'warranty', 'legal', 'seo'],
      default: 'standard',
      index: true,
    },
    title: { type: String, required: true, trim: true },
    kicker: { type: String, trim: true, default: '' },
    subtitle: { type: String, trim: true, default: '' },
    heroImage: { type: String, trim: true, default: '' },
    ctaLabel: { type: String, trim: true, default: '' },
    effectiveDate: { type: String, trim: true, default: '' },
    lastUpdatedDate: { type: String, trim: true, default: '' },
    sections: [
      {
        heading: { type: String, trim: true },
        body: { type: String, trim: true },
      },
    ],
    metadata: { type: Schema.Types.Mixed, default: {} },
    seoTitle: { type: String, trim: true, default: '' },
    seoDescription: { type: String, trim: true, default: '' },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true },
);

// 9. Testimonials
const testimonialSchema = new Schema(
  {
    clientName: { type: String, required: true, trim: true },
    roleOrLocality: { type: String, trim: true, default: '' },
    segment: { type: String, trim: true, default: 'Residential' },
    quote: { type: String, required: true, trim: true },
    systemCapacity: { type: String, trim: true, default: '' },
    isApproved: { type: Boolean, default: false, index: true },
    isPublished: { type: Boolean, default: false, index: true },
    isPlaceholder: { type: Boolean, default: false },
  },
  { timestamps: true },
);

// 10. PortfolioProjects
const portfolioProjectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true, index: true },
    category: {
      type: String,
      enum: ['Residential', 'Commercial', 'Industrial', 'Agricultural', 'Institutional', 'Government'],
      required: true,
      index: true,
    },
    location: { type: String, trim: true, default: 'Lucknow, Uttar Pradesh' },
    systemType: { type: String, trim: true, default: 'On-Grid Solar' },
    systemCapacityKw: { type: String, trim: true, default: '' },
    completionDate: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    images: [{ type: String, trim: true }],
    isPublished: { type: Boolean, default: false, index: true },
    isPlaceholder: { type: Boolean, default: false },
  },
  { timestamps: true },
);

// 11. GalleryItems
const galleryItemSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    mediaType: { type: String, enum: ['image', 'video'], default: 'image', index: true },
    category: { type: String, trim: true, default: 'Installations', index: true },
    url: { type: String, required: true, trim: true },
    caption: { type: String, trim: true, default: '' },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

// 12. FAQs
const faqSchema = new Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
    category: { type: String, trim: true, default: 'General', index: true },
    displayOrder: { type: Number, default: 0, index: true },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

// 13. HelpArticles
const helpArticleSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    category: { type: String, trim: true, default: 'Getting Started', index: true },
    summary: { type: String, trim: true, default: '' },
    content: { type: String, required: true, trim: true },
    isPublished: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

export const BlogPost = mongoose.models.BlogPost || mongoose.model('BlogPost', blogPostSchema, 'blogposts');
export const BlogCategory =
  mongoose.models.BlogCategory || mongoose.model('BlogCategory', blogCategorySchema, 'blogcategories');
export const PageModel = mongoose.models.Page || mongoose.model('Page', pageSchema, 'pages');
export const Testimonial =
  mongoose.models.Testimonial || mongoose.model('Testimonial', testimonialSchema, 'testimonials');
export const PortfolioProject =
  mongoose.models.PortfolioProject ||
  mongoose.model('PortfolioProject', portfolioProjectSchema, 'portfolioprojects');
export const GalleryItem =
  mongoose.models.GalleryItem || mongoose.model('GalleryItem', galleryItemSchema, 'galleryitems');
export const FAQ = mongoose.models.FAQ || mongoose.model('FAQ', faqSchema, 'faqs');
export const HelpArticle =
  mongoose.models.HelpArticle || mongoose.model('HelpArticle', helpArticleSchema, 'helparticles');
