import { Router } from 'express';
import type { Request, Response } from 'express';
import { isDbConnected } from '../../config/db.ts';
import { serverEnv } from '../../config/env.ts';
import {
  BlogCategory,
  BlogPost,
  Career,
  FAQ,
  GalleryItem,
  HelpArticle,
  MediaAward,
  PageModel,
  Partner,
  PortfolioProject,
  Testimonial,
  WebsiteSetting,
} from '../../models/index.ts';

const router = Router();

// Public Website Settings (never leaks secrets)
router.get('/settings/public', async (_req: Request, res: Response) => {
  const fallback = {
    brandName: 'Satya Solar Solution',
    tagline: 'Powering a Greener Tomorrow.',
    positioning: 'Your Trusted Partner for Smarter Solar & Energy Solutions.',
    logoPath: '',
    contactPhone: serverEnv.contactPhone,
    contactEmail: 'support@satyasolarsolution.com',
    whatsappNumber: serverEnv.whatsappNumber,
    defaultWhatsappMessage:
      'Hello Satya Solar Solution, I would like to know more about your solar solutions. Please assist me.',
    officeAddress:
      'SF 003, Parsvnath Plaza, Vibhuti Khund, Lucknow, Near Summit Building, PIN 206010, Uttar Pradesh, India.',
    footerDescription:
      'Your Trusted Partner for Smarter Solar & Energy Solutions. Serving residential, commercial, industrial, agricultural, and government solar energy projects across Lucknow, Uttar Pradesh, India.',
    googleMapsEmbedQuery: 'Satya Solar Solution, SF 003, Parsvnath Plaza, Vibhuti Khand, Lucknow 206010',
    socialLinks: {
      facebook: 'https://www.facebook.com/satyasolarsolution/',
      instagram: 'https://www.instagram.com/satyasolarsolution',
      youtube: 'https://www.youtube.com/@SatyaSolarSolution',
      googleBusiness: 'https://share.google/ZSp5bwl8pA0SdbkY3',
      linkedin: '',
    },
    analytics: {
      ga4MeasurementId: '',
      gtmContainerId: '',
      searchConsoleVerification: '',
      metaPixelId: '',
      requireConsent: true,
    },
    exitIntentPopup: {
      enabled: true,
      cooldownHours: 24,
      headline: 'Wait! Your Journey Towards Smarter Energy Starts Here.',
      description:
        'Discover the right solar solution for your home or business. Request a free consultation with Satya Solar Solution.',
      ctaLabel: 'Get Free Solar Consultation',
    },
    referralProgram: {
      isActive: true,
      rewardSummary:
        'Referral rewards are confirmed based on approved program guidelines in force at commissioning.',
    },
  };

  if (!isDbConnected()) {
    res.json({ ok: true, dbConnected: false, settings: fallback });
    return;
  }

  const doc = await WebsiteSetting.findOne({ key: 'global' }).lean();
  const settings = doc
    ? {
        ...doc,
        socialLinks: {
          facebook: doc.socialLinks?.facebook?.trim() || fallback.socialLinks.facebook,
          instagram: doc.socialLinks?.instagram?.trim() || fallback.socialLinks.instagram,
          youtube: doc.socialLinks?.youtube?.trim() || fallback.socialLinks.youtube,
          googleBusiness:
            doc.socialLinks?.googleBusiness?.trim() || fallback.socialLinks.googleBusiness,
          linkedin: doc.socialLinks?.linkedin?.trim() || fallback.socialLinks.linkedin,
        },
      }
    : fallback;
  res.json({ ok: true, dbConnected: true, settings });
});

// Blogs
router.get('/blogs/categories/list', async (_req: Request, res: Response) => {
  if (!isDbConnected()) {
    res.json({ ok: true, dbConnected: false, items: [] });
    return;
  }
  const items = await BlogCategory.find().sort({ name: 1 }).lean();
  res.json({ ok: true, dbConnected: true, items });
});

router.get('/blogs', async (req: Request, res: Response) => {
  if (!isDbConnected()) {
    res.json({ ok: true, dbConnected: false, items: [] });
    return;
  }
  const search = String(req.query.q || '').trim();
  const category = String(req.query.category || '').trim();
  const query: Record<string, unknown> = { status: 'published' };
  if (category && category !== 'All') query.category = category;
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { excerpt: { $regex: search, $options: 'i' } },
    ];
  }

  const items = await BlogPost.find(query).sort({ isFeatured: -1, createdAt: -1 }).lean();
  res.json({ ok: true, dbConnected: true, items });
});

router.get('/blogs/:slug', async (req: Request, res: Response) => {
  if (!isDbConnected()) {
    res.json({ ok: false, dbConnected: false, item: null });
    return;
  }
  const item = await BlogPost.findOne({
    slug: String(req.params.slug || '').toLowerCase(),
    status: 'published',
  }).lean();

  if (!item) {
    res.status(404).json({ ok: false, message: 'Blog article not found.' });
    return;
  }

  const related = await BlogPost.find({
    status: 'published',
    slug: { $ne: (item as { slug?: string }).slug },
  })
    .limit(3)
    .lean();

  res.json({ ok: true, dbConnected: true, item, related });
});

// Portfolio
router.get('/portfolio', async (req: Request, res: Response) => {
  if (!isDbConnected()) {
    res.json({ ok: true, dbConnected: false, items: [] });
    return;
  }
  const category = String(req.query.category || '').trim();
  const query: Record<string, unknown> = { isPublished: true };
  if (category && category !== 'All') query.category = category;
  const items = await PortfolioProject.find(query).sort({ createdAt: -1 }).lean();
  res.json({ ok: true, dbConnected: true, items });
});

router.get('/portfolio/:slug', async (req: Request, res: Response) => {
  if (!isDbConnected()) {
    res.status(404).json({ ok: false, message: 'Not found.' });
    return;
  }
  const item = await PortfolioProject.findOne({
    slug: String(req.params.slug || '').toLowerCase(),
    isPublished: true,
  }).lean();
  if (!item) {
    res.status(404).json({ ok: false, message: 'Project not found.' });
    return;
  }
  res.json({ ok: true, item });
});

// Gallery
router.get('/gallery', async (_req: Request, res: Response) => {
  if (!isDbConnected()) {
    res.json({ ok: true, dbConnected: false, items: [] });
    return;
  }
  const items = await GalleryItem.find({ isPublished: true }).sort({ createdAt: -1 }).lean();
  res.json({ ok: true, dbConnected: true, items });
});

// Testimonials
router.get('/testimonials', async (_req: Request, res: Response) => {
  if (!isDbConnected()) {
    res.json({ ok: true, dbConnected: false, items: [] });
    return;
  }
  const items = await Testimonial.find({ isApproved: true, isPublished: true })
    .sort({ createdAt: -1 })
    .lean();
  res.json({ ok: true, dbConnected: true, items });
});

// FAQs
router.get('/faqs', async (_req: Request, res: Response) => {
  if (!isDbConnected()) {
    res.json({ ok: true, dbConnected: false, items: [] });
    return;
  }
  const items = await FAQ.find({ isPublished: true }).sort({ displayOrder: 1 }).lean();
  res.json({ ok: true, dbConnected: true, items });
});

// Help Center
router.get('/help', async (req: Request, res: Response) => {
  if (!isDbConnected()) {
    res.json({ ok: true, dbConnected: false, items: [] });
    return;
  }
  const q = String(req.query.q || '').trim();
  const query: Record<string, unknown> = { isPublished: true };
  if (q) {
    query.$or = [
      { title: { $regex: q, $options: 'i' } },
      { summary: { $regex: q, $options: 'i' } },
      { content: { $regex: q, $options: 'i' } },
    ];
  }
  const items = await HelpArticle.find(query).sort({ createdAt: -1 }).lean();
  res.json({ ok: true, dbConnected: true, items });
});

// Careers
router.get('/careers', async (_req: Request, res: Response) => {
  if (!isDbConnected()) {
    res.json({ ok: true, dbConnected: false, items: [] });
    return;
  }
  const items = await Career.find({ status: 'open' }).sort({ createdAt: -1 }).lean();
  res.json({ ok: true, dbConnected: true, items });
});

router.get('/careers/:slug', async (req: Request, res: Response) => {
  if (!isDbConnected()) {
    res.status(404).json({ ok: false, message: 'Job listing not found.' });
    return;
  }
  const item = await Career.findOne({ slug: String(req.params.slug || '').toLowerCase() }).lean();
  if (!item) {
    res.status(404).json({ ok: false, message: 'Job listing not found.' });
    return;
  }
  res.json({ ok: true, item });
});

// Verified Partners
router.get('/partners', async (_req: Request, res: Response) => {
  if (!isDbConnected()) {
    res.json({ ok: true, dbConnected: false, items: [] });
    return;
  }
  const items = await Partner.find({ isVerified: true, isPublished: true }).sort({ name: 1 }).lean();
  res.json({ ok: true, dbConnected: true, items });
});

// Media & Awards
router.get('/media-awards', async (_req: Request, res: Response) => {
  if (!isDbConnected()) {
    res.json({ ok: true, dbConnected: false, items: [] });
    return;
  }
  const items = await MediaAward.find({ isVerified: true, isPublished: true })
    .sort({ createdAt: -1 })
    .lean();
  res.json({ ok: true, dbConnected: true, items });
});

// Editable Pages (Homepage, Warranty, Legal)
router.get('/pages/:slug', async (req: Request, res: Response) => {
  if (!isDbConnected()) {
    res.json({ ok: true, dbConnected: false, page: null });
    return;
  }
  const page = await PageModel.findOne({
    slug: String(req.params.slug || '').toLowerCase(),
    isPublished: true,
  }).lean();
  res.json({ ok: true, dbConnected: true, page: page || null });
});

export default router;
