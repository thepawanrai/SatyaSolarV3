import { Router } from 'express';
import type { Response } from 'express';
import { isDbConnected } from '../../config/db.ts';
import {
  AdminUser,
  BlogCategory,
  BlogPost,
  CalculatorLead,
  CalculatorSetting,
  Career,
  ChannelPartnerApplication,
  ContactEnquiry,
  FAQ,
  GalleryItem,
  HelpArticle,
  JobApplication,
  LEAD_STATUSES,
  Lead,
  MediaAward,
  NewsletterSubscriber,
  PageModel,
  Partner,
  PortfolioProject,
  ReferralApplication,
  ServiceRequest,
  SupportTicket,
  Testimonial,
  WebsiteSetting,
} from '../../models/index.ts';
import {
  requireAdminAuth,
  requireAdminRole,
  type AuthenticatedRequest,
} from '../../middleware/auth.ts';
import { uploadImageMiddleware } from '../../middleware/upload.ts';
import { escapeCsvCell, hashPassword, isValidEmail } from '../../utils/security.ts';
import { createCrudRouter } from './crudHelper.ts';

const router = Router();

router.use(requireAdminAuth);

function requireDb(res: Response): boolean {
  if (!isDbConnected()) {
    res.status(503).json({
      ok: false,
      dbConnected: false,
      message: 'MongoDB is not connected. Configure MONGODB_URI to manage database records.',
    });
    return false;
  }
  return true;
}

// 1. Dashboard Overview (real MongoDB counts & aggregations)
router.get('/dashboard', async (_req: AuthenticatedRequest, res: Response) => {
  if (!isDbConnected()) {
    res.json({
      ok: true,
      dbConnected: false,
      metrics: {
        totalLeads: 0,
        newLeads: 0,
        contactEnquiries: 0,
        calculatorSubmissions: 0,
        serviceRequests: 0,
        referralApplications: 0,
        channelPartnerApplications: 0,
        jobApplications: 0,
        newsletterSubscribers: 0,
      },
      leadStatusOverview: [],
      monthlyEnquiries: [],
      recentEnquiries: [],
      recentServiceRequests: [],
    });
    return;
  }

  const [
    totalLeads,
    newLeads,
    contactEnquiries,
    calculatorSubmissions,
    serviceRequests,
    referralApplications,
    channelPartnerApplications,
    jobApplications,
    newsletterSubscribers,
    statusAgg,
    monthlyAgg,
    recentEnquiries,
    recentServiceRequests,
  ] = await Promise.all([
    Lead.countDocuments(),
    Lead.countDocuments({ status: 'New' }),
    ContactEnquiry.countDocuments(),
    CalculatorLead.countDocuments(),
    ServiceRequest.countDocuments(),
    ReferralApplication.countDocuments(),
    ChannelPartnerApplication.countDocuments(),
    JobApplication.countDocuments(),
    NewsletterSubscriber.countDocuments({ status: 'Subscribed' }),
    Lead.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Lead.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 12 },
    ]),
    Lead.find().sort({ createdAt: -1 }).limit(6).lean(),
    ServiceRequest.find().sort({ createdAt: -1 }).limit(6).lean(),
  ]);

  const statusMap = new Map<string, number>();
  for (const row of statusAgg as Array<{ _id: string; count: number }>) {
    statusMap.set(row._id, row.count);
  }

  const leadStatusOverview = LEAD_STATUSES.map((status) => ({
    status,
    count: statusMap.get(status) || 0,
  }));

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthlyEnquiries = (monthlyAgg as Array<{ _id: { year: number; month: number }; count: number }>).map(
    (m) => ({
      label: `${monthNames[(m._id.month - 1) % 12]} ${m._id.year}`,
      count: m.count,
    }),
  );

  res.json({
    ok: true,
    dbConnected: true,
    metrics: {
      totalLeads,
      newLeads,
      contactEnquiries,
      calculatorSubmissions,
      serviceRequests,
      referralApplications,
      channelPartnerApplications,
      jobApplications,
      newsletterSubscribers,
    },
    leadStatusOverview,
    monthlyEnquiries,
    recentEnquiries,
    recentServiceRequests,
  });
});

// 2. Leads CRM (Search, Filter, Sort, Pagination, Notes, CSV Export)
router.get('/leads', async (req: AuthenticatedRequest, res: Response) => {
  if (!requireDb(res)) return;

  const page = Math.max(1, Number(req.query.page || 1));
  const limit = Math.min(100, Math.max(1, Number(req.query.limit || 20)));
  const q = String(req.query.q || '').trim();
  const status = String(req.query.status || '').trim();
  const category = String(req.query.category || '').trim();
  const source = String(req.query.source || '').trim();
  const sortField = String(req.query.sort || 'createdAt');
  const sortDir = req.query.dir === 'asc' ? 1 : -1;

  const allowedSorts = new Set(['createdAt', 'name', 'status', 'monthlyElectricityBill', 'followUpDate']);
  const safeSort = allowedSorts.has(sortField) ? sortField : 'createdAt';

  const query: Record<string, unknown> = {};
  if (status && status !== 'All') query.status = status;
  if (category && category !== 'All') query.customerCategory = category;
  if (source && source !== 'All') query.enquirySource = source;
  if (q) {
    query.$or = [
      { name: { $regex: q, $options: 'i' } },
      { phone: { $regex: q, $options: 'i' } },
      { email: { $regex: q, $options: 'i' } },
      { city: { $regex: q, $options: 'i' } },
    ];
  }

  const [items, total] = await Promise.all([
    Lead.find(query)
      .sort({ [safeSort]: sortDir })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Lead.countDocuments(query),
  ]);

  res.json({ ok: true, items, total, page, totalPages: Math.ceil(total / limit) });
});

router.get('/leads/export/csv', async (_req: AuthenticatedRequest, res: Response) => {
  if (!requireDb(res)) return;
  const leads = await Lead.find().sort({ createdAt: -1 }).limit(5000).lean();

  const headers = [
    'Name',
    'Phone',
    'Email',
    'City',
    'Category',
    'Interested Solution',
    'Monthly Bill',
    'Source',
    'Status',
    'Assigned To',
    'Follow Up Date',
    'Created At',
  ];
  const lines = [headers.map(escapeCsvCell).join(',')];

  for (const row of leads as Array<Record<string, unknown>>) {
    lines.push(
      [
        row.name,
        row.phone,
        row.email,
        row.city,
        row.customerCategory,
        row.interestedSolution,
        row.monthlyElectricityBill ?? '',
        row.enquirySource,
        row.status,
        row.assignedTeamMember,
        row.followUpDate ? new Date(String(row.followUpDate)).toISOString().slice(0, 10) : '',
        row.createdAt ? new Date(String(row.createdAt)).toISOString() : '',
      ]
        .map(escapeCsvCell)
        .join(','),
    );
  }

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="satya-solar-solution-leads.csv"');
  res.send(lines.join('\n'));
});

router.post('/leads', async (req: AuthenticatedRequest, res: Response) => {
  if (!requireDb(res)) return;
  const created = await Lead.create({ ...req.body, enquirySource: 'manual_admin' });
  res.status(201).json({ ok: true, item: created });
});

router.patch('/leads/:id', async (req: AuthenticatedRequest, res: Response) => {
  if (!requireDb(res)) return;
  const updated = await Lead.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!updated) {
    res.status(404).json({ ok: false, message: 'Lead not found.' });
    return;
  }
  res.json({ ok: true, item: updated });
});

router.post('/leads/:id/notes', async (req: AuthenticatedRequest, res: Response) => {
  if (!requireDb(res)) return;
  const text = String((req.body as Record<string, unknown>)?.text || '').trim();
  if (!text) {
    res.status(400).json({ ok: false, message: 'Note text is required.' });
    return;
  }
  const updated = await Lead.findByIdAndUpdate(
    req.params.id,
    {
      $push: {
        notes: {
          text,
          author: req.adminUser?.name || 'Admin',
          createdAt: new Date(),
        },
      },
    },
    { new: true },
  );
  if (!updated) {
    res.status(404).json({ ok: false, message: 'Lead not found.' });
    return;
  }
  res.json({ ok: true, item: updated });
});

router.delete('/leads/:id', async (req: AuthenticatedRequest, res: Response) => {
  if (!requireDb(res)) return;
  await Lead.findByIdAndDelete(req.params.id);
  res.json({ ok: true, message: 'Lead deleted.' });
});

// 3-18: Standard CRUD collections
router.use(
  '/contact-enquiries',
  createCrudRouter(ContactEnquiry, {
    searchFields: ['fullName', 'mobile', 'email', 'city'],
    filterFields: ['status'],
  }),
);
router.use(
  '/calculator-leads',
  createCrudRouter(CalculatorLead, {
    searchFields: ['name', 'phone', 'email'],
    filterFields: ['calculatorType'],
  }),
);
router.use(
  '/service-requests',
  createCrudRouter(ServiceRequest, {
    searchFields: ['requestId', 'name', 'mobile', 'issueCategory'],
    filterFields: ['status', 'systemType'],
  }),
);
router.use(
  '/support-tickets',
  createCrudRouter(SupportTicket, {
    searchFields: ['ticketCode', 'name', 'phone', 'subject'],
    filterFields: ['status'],
  }),
);
router.use(
  '/blogs',
  createCrudRouter(BlogPost, {
    searchFields: ['title', 'slug', 'category'],
    filterFields: ['status', 'category'],
  }),
);
router.use(
  '/blog-categories',
  createCrudRouter(BlogCategory, {
    searchFields: ['name', 'slug'],
    defaultSort: { name: 1 },
  }),
);
router.use(
  '/pages',
  createCrudRouter(PageModel, {
    searchFields: ['title', 'slug'],
    filterFields: ['pageType'],
    defaultSort: { slug: 1 },
  }),
);
router.use(
  '/portfolio',
  createCrudRouter(PortfolioProject, {
    searchFields: ['title', 'location', 'systemType'],
    filterFields: ['category'],
  }),
);
router.use(
  '/testimonials',
  createCrudRouter(Testimonial, {
    searchFields: ['clientName', 'quote', 'segment'],
  }),
);
router.use(
  '/gallery',
  createCrudRouter(GalleryItem, {
    searchFields: ['title', 'category'],
    filterFields: ['mediaType', 'category'],
  }),
);
router.use(
  '/faqs',
  createCrudRouter(FAQ, {
    searchFields: ['question', 'answer', 'category'],
    filterFields: ['category'],
    defaultSort: { displayOrder: 1 },
  }),
);
router.use(
  '/help-articles',
  createCrudRouter(HelpArticle, {
    searchFields: ['title', 'category', 'content'],
    filterFields: ['category'],
  }),
);
router.use(
  '/careers',
  createCrudRouter(Career, {
    searchFields: ['title', 'department', 'location'],
    filterFields: ['status'],
  }),
);
router.use(
  '/job-applications',
  createCrudRouter(JobApplication, {
    searchFields: ['applicantName', 'email', 'jobTitle'],
    filterFields: ['status'],
  }),
);
router.use(
  '/channel-partners',
  createCrudRouter(ChannelPartnerApplication, {
    searchFields: ['businessName', 'contactPerson', 'city', 'phone'],
    filterFields: ['status'],
  }),
);
router.use(
  '/referrals',
  createCrudRouter(ReferralApplication, {
    searchFields: ['referralId', 'referrerName', 'friendName', 'referrerPhone'],
    filterFields: ['status'],
  }),
);
router.use(
  '/partners',
  createCrudRouter(Partner, {
    searchFields: ['name', 'description'],
    filterFields: ['category'],
  }),
);
router.use(
  '/media-awards',
  createCrudRouter(MediaAward, {
    searchFields: ['title', 'sourceOrIssuer'],
    filterFields: ['entryType'],
  }),
);
router.use(
  '/newsletter',
  createCrudRouter(NewsletterSubscriber, {
    searchFields: ['email'],
    filterFields: ['status'],
  }),
);

// Singleton Settings Endpoints (WebsiteSettings + CalculatorSettings)
router.get('/website-settings', async (_req: AuthenticatedRequest, res: Response) => {
  if (!requireDb(res)) return;
  let doc = await WebsiteSetting.findOne({ key: 'global' }).lean();
  if (!doc) doc = await WebsiteSetting.create({ key: 'global' });
  res.json({ ok: true, settings: doc });
});

router.put('/website-settings', async (req: AuthenticatedRequest, res: Response) => {
  if (!requireDb(res)) return;
  const payload = { ...(req.body || {}) };
  delete payload.key;
  const updated = await WebsiteSetting.findOneAndUpdate(
    { key: 'global' },
    { $set: payload },
    { new: true, upsert: true, runValidators: true },
  );
  res.json({ ok: true, settings: updated });
});

router.get('/calculator-settings', async (_req: AuthenticatedRequest, res: Response) => {
  if (!requireDb(res)) return;
  let doc = await CalculatorSetting.findOne({ key: 'default' }).lean();
  if (!doc) doc = await CalculatorSetting.create({ key: 'default' });
  res.json({ ok: true, settings: doc });
});

router.put('/calculator-settings', async (req: AuthenticatedRequest, res: Response) => {
  if (!requireDb(res)) return;
  const payload = { ...(req.body || {}) };
  delete payload.key;
  const updated = await CalculatorSetting.findOneAndUpdate(
    { key: 'default' },
    { $set: payload },
    { new: true, upsert: true, runValidators: true },
  );
  res.json({ ok: true, settings: updated });
});

// Admin Image Upload
router.post(
  '/upload/image',
  uploadImageMiddleware.single('image'),
  (req: AuthenticatedRequest, res: Response) => {
    if (!req.file) {
      res.status(400).json({ ok: false, message: 'No image file provided.' });
      return;
    }
    res.status(201).json({
      ok: true,
      url: `/uploads/images/${req.file.filename}`,
    });
  },
);

// Admin Users Management (Super Admin & Admin only, never exposes passwordHash)
router.get('/users', requireAdminRole(['super_admin', 'admin']), async (_req, res: Response) => {
  if (!requireDb(res)) return;
  const users = await AdminUser.find()
    .select('name email role isActive lastLoginAt createdAt')
    .sort({ createdAt: -1 })
    .lean();
  res.json({ ok: true, items: users });
});

router.post('/users', requireAdminRole(['super_admin']), async (req: AuthenticatedRequest, res: Response) => {
  if (!requireDb(res)) return;
  const body = (req.body || {}) as Record<string, unknown>;
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');
  const role = String(body.role || 'admin');

  if (name.length < 2 || !isValidEmail(email) || password.length < 8) {
    res.status(400).json({
      ok: false,
      message: 'Valid name, email, and password (min 8 chars) are required.',
    });
    return;
  }

  const passwordHash = await hashPassword(password);
  const created = await AdminUser.create({
    name,
    email,
    passwordHash,
    role: ['super_admin', 'admin', 'editor'].includes(role) ? role : 'admin',
    isActive: true,
  });

  res.status(201).json({
    ok: true,
    item: {
      _id: created._id,
      name: created.name,
      email: created.email,
      role: created.role,
      isActive: created.isActive,
    },
  });
});

router.patch('/users/:id', requireAdminRole(['super_admin']), async (req: AuthenticatedRequest, res: Response) => {
  if (!requireDb(res)) return;
  const body = { ...(req.body || {}) } as Record<string, unknown>;
  delete body.passwordHash;
  if (typeof body.newPassword === 'string' && body.newPassword.length >= 8) {
    body.passwordHash = await hashPassword(body.newPassword);
    delete body.newPassword;
  }
  const updated = await AdminUser.findByIdAndUpdate(req.params.id, body, { new: true }).select(
    'name email role isActive lastLoginAt',
  );
  if (!updated) {
    res.status(404).json({ ok: false, message: 'Admin user not found.' });
    return;
  }
  res.json({ ok: true, item: updated });
});

router.delete('/users/:id', requireAdminRole(['super_admin']), async (req: AuthenticatedRequest, res: Response) => {
  if (!requireDb(res)) return;
  if (req.adminUser?.sub === req.params.id) {
    res.status(400).json({ ok: false, message: 'You cannot delete your own active admin account.' });
    return;
  }
  await AdminUser.findByIdAndDelete(req.params.id);
  res.json({ ok: true, message: 'Admin user deleted.' });
});

export default router;
