import { Router } from 'express';
import type { Request, Response } from 'express';
import { isDbConnected } from '../../config/db.ts';
import {
  CalculatorLead,
  CalculatorSetting,
  Career,
  ChannelPartnerApplication,
  ContactEnquiry,
  JobApplication,
  Lead,
  NewsletterSubscriber,
  ReferralApplication,
  ServiceRequest,
  SupportTicket,
} from '../../models/index.ts';
import { publicSubmissionLimiter } from '../../middleware/security.ts';
import {
  uploadResumeMiddleware,
  uploadSupportPhotosMiddleware,
} from '../../middleware/upload.ts';
import { generateChatbotResponse } from '../../services/chatbotService.ts';
import {
  isGoogleSheetsWebhookConfigured,
  pushRecordToGoogleSheets,
} from '../../services/googleSheetsService.ts';
import {
  generateSafeCode,
  isValidEmail,
  isValidPhone,
  normalizePhoneDigits,
} from '../../utils/security.ts';

const router = Router();

function ensureDb(res: Response): boolean {
  if (!isDbConnected() && !isGoogleSheetsWebhookConfigured()) {
    res.status(503).json({
      ok: false,
      dbConnected: false,
      message:
        'Database connection is not configured yet. Please configure MONGODB_URI or GOOGLE_SHEETS_WEBHOOK_URL, or call +91 9889285285.',
    });
    return false;
  }
  return true;
}

function isHoneypotTriggered(body: Record<string, unknown>): boolean {
  return typeof body.website_url === 'string' && body.website_url.trim().length > 0;
}

async function createOrDeduplicateLead(payload: {
  name: string;
  phone: string;
  email?: string;
  city?: string;
  state?: string;
  customerCategory?: string;
  interestedSolution?: string;
  monthlyElectricityBill?: number;
  rooftopAreaSqFt?: number;
  preferredDate?: string;
  enquirySource: string;
  message?: string;
}) {
  const digits = normalizePhoneDigits(payload.phone);
  const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
  const dedupeKey = `${digits}:${payload.enquirySource}`;

  const existing = await Lead.findOne({
    dedupeKey,
    createdAt: { $gte: fiveMinutesAgo },
  });

  if (existing) {
    return { lead: existing, duplicate: true };
  }

  const allowedCategories = new Set([
    'Residential',
    'Commercial',
    'Industrial',
    'Agricultural',
    'Institutional',
    'Government',
    'Other',
  ]);
  const safeCategory =
    payload.customerCategory && allowedCategories.has(payload.customerCategory)
      ? payload.customerCategory
      : 'Residential';

  const lead = await Lead.create({
    name: payload.name,
    phone: payload.phone,
    email: payload.email || '',
    city: payload.city || 'Lucknow',
    state: payload.state || 'Uttar Pradesh',
    customerCategory: safeCategory,
    interestedSolution: payload.interestedSolution || 'Solar Consultation',
    monthlyElectricityBill: payload.monthlyElectricityBill,
    rooftopAreaSqFt: payload.rooftopAreaSqFt,
    preferredDate: payload.preferredDate || '',
    enquirySource: payload.enquirySource,
    message: payload.message || '',
    dedupeKey,
  });

  return { lead, duplicate: false };
}

// POST /api/v1/leads (Site visits, hero CTAs, exit-intent, general enquiries)
router.post('/leads', publicSubmissionLimiter, async (req: Request, res: Response) => {
  const body = (req.body || {}) as Record<string, unknown>;
  if (isHoneypotTriggered(body)) {
    res.status(202).json({ ok: true, message: 'Submission received.' });
    return;
  }
  if (!ensureDb(res)) return;

  const name = String(body.fullName || body.name || '').trim();
  const phone = String(body.phone || body.mobile || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const city = String(body.city || body.location || 'Lucknow').trim();
  const customerCategory = String(body.customerCategory || body.propertyType || 'Residential').trim();
  const interestedSolution = String(body.interestedSolution || body.segment || body.interestedService || 'Solar Consultation').trim();
  const message = String(body.message || '').trim();
  const preferredDate = String(body.preferredDate || '').trim();
  const source = String(body.source || body.enquirySource || 'site_visit_form').trim();
  const monthlyElectricityBill =
    body.monthlyBill !== undefined && body.monthlyBill !== '' ? Number(body.monthlyBill) : undefined;
  const rooftopAreaSqFt =
    body.rooftopArea !== undefined && body.rooftopArea !== '' ? Number(body.rooftopArea) : undefined;

  if (name.length < 2) {
    res.status(400).json({ ok: false, message: 'Please enter your full name.' });
    return;
  }
  if (!isValidPhone(phone)) {
    res.status(400).json({ ok: false, message: 'Please provide a valid 10-digit mobile number.' });
    return;
  }
  if (email && !isValidEmail(email)) {
    res.status(400).json({ ok: false, message: 'Please provide a valid email address.' });
    return;
  }

  try {
    const allowedSources = new Set([
      'contact_form',
      'site_visit_form',
      'hero_cta',
      'calculator_installation',
      'calculator_energy',
      'exit_intent_popup',
      'chatbot',
    ]);
    const enquirySource = allowedSources.has(source) ? source : 'site_visit_form';

    const {
      lead,
    } = isDbConnected()
      ? await createOrDeduplicateLead({
          name,
          phone,
          email,
          city,
          customerCategory,
          interestedSolution,
          monthlyElectricityBill: Number.isFinite(monthlyElectricityBill) ? monthlyElectricityBill : undefined,
          rooftopAreaSqFt: Number.isFinite(rooftopAreaSqFt) ? rooftopAreaSqFt : undefined,
          preferredDate,
          enquirySource,
          message,
        })
      : { lead: { _id: generateSafeCode('LEAD') } };

    void pushRecordToGoogleSheets('Leads', {
      id: String(lead._id),
      name,
      phone,
      email,
      city,
      state: 'Uttar Pradesh',
      customerCategory,
      interestedSolution,
      monthlyElectricityBill: Number.isFinite(monthlyElectricityBill) ? monthlyElectricityBill : '',
      rooftopAreaSqFt: Number.isFinite(rooftopAreaSqFt) ? rooftopAreaSqFt : '',
      preferredDate,
      enquirySource,
      status: 'New',
      message,
    });

    res.status(201).json({
      ok: true,
      leadId: lead._id,
      message:
        'Thank you! Your request has been saved. Our Lucknow solar team will contact you shortly.',
    });
  } catch (err) {
    console.error('[Lead Intake Error]', err);
    res.status(500).json({ ok: false, message: 'Could not save your request. Please try again.' });
  }
});

// POST /api/v1/contact (Contact form + ContactEnquiry record)
router.post('/contact', publicSubmissionLimiter, async (req: Request, res: Response) => {
  const body = (req.body || {}) as Record<string, unknown>;
  if (isHoneypotTriggered(body)) {
    res.status(202).json({ ok: true, message: 'Submission received.' });
    return;
  }
  if (!ensureDb(res)) return;

  const fullName = String(body.fullName || '').trim();
  const mobile = String(body.mobile || body.phone || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const city = String(body.city || 'Lucknow').trim();
  const customerCategory = String(body.customerCategory || 'Residential').trim();
  const interestedService = String(body.interestedService || body.segment || 'Solar Consultation').trim();
  const monthlyBill =
    body.monthlyBill !== undefined && body.monthlyBill !== '' ? Number(body.monthlyBill) : undefined;
  const message = String(body.message || '').trim();

  if (fullName.length < 2) {
    res.status(400).json({ ok: false, message: 'Please enter your full name.' });
    return;
  }
  if (!isValidPhone(mobile)) {
    res.status(400).json({ ok: false, message: 'Please provide a valid 10-digit mobile number.' });
    return;
  }
  if (email && !isValidEmail(email)) {
    res.status(400).json({ ok: false, message: 'Please provide a valid email address.' });
    return;
  }

  try {
    let enquiryId: unknown = generateSafeCode('ENQ');
    if (isDbConnected()) {
      const { lead } = await createOrDeduplicateLead({
        name: fullName,
        phone: mobile,
        email,
        city,
        customerCategory,
        interestedSolution: interestedService,
        monthlyElectricityBill: Number.isFinite(monthlyBill) ? monthlyBill : undefined,
        enquirySource: 'contact_form',
        message,
      });

      const enquiry = await ContactEnquiry.create({
        fullName,
        mobile,
        email,
        city,
        customerCategory,
        interestedService,
        monthlyBill: Number.isFinite(monthlyBill) ? monthlyBill : undefined,
        message,
        source: 'contact_form',
        leadId: lead._id,
      });
      enquiryId = enquiry._id;
    }

    void pushRecordToGoogleSheets('Contact Enquiries', {
      id: String(enquiryId),
      fullName,
      mobile,
      email,
      city,
      customerCategory,
      interestedService,
      monthlyBill: Number.isFinite(monthlyBill) ? monthlyBill : '',
      message,
      source: 'contact_form',
      status: 'New',
    });

    res.status(201).json({
      ok: true,
      enquiryId,
      message:
        'Thank you for contacting Satya Solar Solution. Our Lucknow office has logged your enquiry and will respond shortly.',
    });
  } catch (err) {
    console.error('[Contact Intake Error]', err);
    res.status(500).json({ ok: false, message: 'Failed to submit contact enquiry.' });
  }
});

// GET /api/v1/calculators/settings
router.get('/calculators/settings', async (_req: Request, res: Response) => {
  const defaults = {
    defaultTariffInrPerUnit: 7.5,
    avgDailyGenerationPerKw: 4.0,
    defaultSystemEfficiency: 0.85,
    defaultPerformanceRatio: 0.78,
    rooftopSqFtPerKw: 100,
    co2KgPerKwh: 0.82,
    treesPerTonCo2: 45,
    indicativeCostPerKw: { onGridInr: 0, offGridInr: 0, hybridInr: 0 },
    verifiedSubsidyEnabled: false,
    verifiedSubsidyNote:
      'Subsidy eligibility and exact disbursement depend on official PM Surya Ghar / MNRE / DISCOM verification. Request a customized quotation for current applicable estimates.',
    assumptionNotes:
      'Estimates use configurable irradiation and performance ratio assumptions for Lucknow, Uttar Pradesh. Actual output varies with roof tilt, shading, weather, and grid availability.',
  };

  if (!isDbConnected()) {
    res.json({ ok: true, dbConnected: false, settings: defaults });
    return;
  }

  try {
    const doc = await CalculatorSetting.findOne({ key: 'default' }).lean();
    res.json({ ok: true, dbConnected: true, settings: doc || defaults });
  } catch {
    res.json({ ok: true, dbConnected: false, settings: defaults });
  }
});

// POST /api/v1/calculators/installation
router.post('/calculators/installation', publicSubmissionLimiter, async (req: Request, res: Response) => {
  const body = (req.body || {}) as Record<string, unknown>;
  const monthlyBill = Number(body.monthlyBill || 0);
  const monthlyUnits = Number(body.monthlyUnits || 0);
  const tariff = Number(body.tariff || 7.5);
  const customerCategory = String(body.customerCategory || 'Residential').trim();
  const state = String(body.state || 'Uttar Pradesh').trim();
  const city = String(body.city || 'Lucknow').trim();
  const rooftopArea = Number(body.rooftopArea || 0);
  const preferredSystem = String(body.preferredSystem || 'On-Grid') as 'On-Grid' | 'Off-Grid' | 'Hybrid';

  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  const email = String(body.email || '').trim().toLowerCase();

  if ((monthlyBill <= 0 && monthlyUnits <= 0) || tariff <= 0) {
    res.status(400).json({
      ok: false,
      message: 'Please provide a valid monthly electricity bill or monthly unit consumption and tariff.',
    });
    return;
  }

  let settingsDoc: Record<string, unknown> | null = null;
  if (isDbConnected()) {
    settingsDoc = (await CalculatorSetting.findOne({ key: 'default' }).lean()) as Record<string, unknown> | null;
  }

  const avgDailyGen = Number(settingsDoc?.avgDailyGenerationPerKw || 4.0);
  const sqFtPerKw = Number(settingsDoc?.rooftopSqFtPerKw || 100);
  const costConfig = (settingsDoc?.indicativeCostPerKw || {}) as Record<string, number>;

  const effectiveUnits = monthlyUnits > 0 ? monthlyUnits : monthlyBill / tariff;
  const monthlyGenPerKw = avgDailyGen * 30;
  let recommendedKw = Math.max(1, Math.round((effectiveUnits / monthlyGenPerKw) * 2) / 2);

  if (rooftopArea > 0) {
    const maxKwByRoof = Math.floor((rooftopArea / sqFtPerKw) * 2) / 2;
    if (maxKwByRoof >= 1 && recommendedKw > maxKwByRoof) {
      recommendedKw = maxKwByRoof;
    }
  }

  const estimatedMonthlyGen = Math.round(recommendedKw * monthlyGenPerKw);
  const estimatedAnnualGen = estimatedMonthlyGen * 12;
  const estimatedMonthlySavings = Math.round(estimatedMonthlyGen * tariff);
  const estimatedAnnualSavings = estimatedMonthlySavings * 12;

  const perKwRate =
    preferredSystem === 'Off-Grid'
      ? Number(costConfig.offGridInr || 0)
      : preferredSystem === 'Hybrid'
        ? Number(costConfig.hybridInr || 0)
        : Number(costConfig.onGridInr || 0);

  const hasConfiguredRate = perKwRate > 0;
  const estimatedCost = hasConfiguredRate ? Math.round(recommendedKw * perKwRate) : null;
  const paybackYears =
    estimatedCost && estimatedAnnualSavings > 0
      ? Number((estimatedCost / estimatedAnnualSavings).toFixed(1))
      : null;

  const results = {
    recommendedCapacityKw: recommendedKw,
    estimatedMonthlyGenerationKwh: estimatedMonthlyGen,
    estimatedAnnualGenerationKwh: estimatedAnnualGen,
    estimatedMonthlySavingsInr: estimatedMonthlySavings,
    estimatedAnnualSavingsInr: estimatedAnnualSavings,
    estimatedInstallationCostInr: estimatedCost,
    requiresCustomQuote: !hasConfiguredRate,
    estimatedPaybackYears: paybackYears,
    subsidyStatus: settingsDoc?.verifiedSubsidyEnabled
      ? String(settingsDoc.verifiedSubsidyNote || '')
      : 'Subsidy depends on official MNRE / PM Surya Ghar verification. Request a customized quotation.',
    estimatedNetInvestmentInr: estimatedCost,
  };

  let savedToDb = false;
  let calculatorLeadId: unknown = null;

  if (isDbConnected()) {
    try {
      let leadId = undefined;
      if (name.length >= 2 && isValidPhone(phone)) {
        const { lead } = await createOrDeduplicateLead({
          name,
          phone,
          email,
          city,
          state,
          customerCategory,
          interestedSolution: `${preferredSystem} (${recommendedKw} kW est.)`,
          monthlyElectricityBill: monthlyBill || Math.round(effectiveUnits * tariff),
          rooftopAreaSqFt: rooftopArea || undefined,
          enquirySource: 'calculator_installation',
          message: `Installation calculator estimate: ${recommendedKw} kW ${preferredSystem}`,
        });
        leadId = lead._id;
      }

      const calcDoc = await CalculatorLead.create({
        calculatorType: 'installation',
        name: name || 'Calculator Visitor',
        phone,
        email,
        inputs: {
          monthlyBill,
          monthlyUnits,
          tariff,
          customerCategory,
          state,
          city,
          rooftopArea,
          preferredSystem,
        },
        results,
        leadId,
      });
      savedToDb = true;
      calculatorLeadId = calcDoc._id;
    } catch (err) {
      console.error('[Calculator Lead Save Error]', err);
    }
  }

  if (name.length >= 2 || isValidPhone(phone) || email) {
    void pushRecordToGoogleSheets('Calculator Leads', {
      id: String(calculatorLeadId || generateSafeCode('CALC')),
      calculatorType: 'installation',
      name: name || 'Calculator Visitor',
      phone,
      email,
      city,
      preferredSystem,
      monthlyBill,
      recommendedCapacityKw: recommendedKw,
      estimatedMonthlySavingsInr: estimatedMonthlySavings,
      estimatedInstallationCostInr: estimatedCost ?? '',
    });
  }

  res.json({
    ok: true,
    savedToDb,
    calculatorLeadId,
    results,
  });
});

// POST /api/v1/calculators/energy
router.post('/calculators/energy', publicSubmissionLimiter, async (req: Request, res: Response) => {
  const body = (req.body || {}) as Record<string, unknown>;
  const capacityKw = Number(body.capacityKw || 0);
  const location = String(body.location || 'Lucknow, Uttar Pradesh').trim();
  const irradiation = Number(body.irradiation || 5.1); // kWh/m2/day
  const systemEfficiency = Number(body.systemEfficiency || 0.85);
  const performanceRatio = Number(body.performanceRatio || 0.78);
  const periodYears = Number(body.periodYears || 1);
  const tariff = Number(body.tariff || 7.5);

  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  const email = String(body.email || '').trim().toLowerCase();

  if (capacityKw <= 0 || irradiation <= 0 || systemEfficiency <= 0 || performanceRatio <= 0) {
    res.status(400).json({
      ok: false,
      message: 'Please provide positive values for capacity, irradiation, efficiency, and performance ratio.',
    });
    return;
  }

  let co2Factor = 0.82;
  let treesPerTon = 45;
  if (isDbConnected()) {
    const s = (await CalculatorSetting.findOne({ key: 'default' }).lean()) as Record<string, unknown> | null;
    if (s?.co2KgPerKwh) co2Factor = Number(s.co2KgPerKwh);
    if (s?.treesPerTonCo2) treesPerTon = Number(s.treesPerTonCo2);
  }

  const dailyKwh = Number((capacityKw * irradiation * systemEfficiency * performanceRatio).toFixed(2));
  const monthlyKwh = Math.round(dailyKwh * 30);
  const annualKwh = Math.round(dailyKwh * 365);
  const periodKwh = Math.round(annualKwh * Math.max(1, periodYears));
  const estimatedPeriodSavingsInr = Math.round(periodKwh * tariff);
  const co2MitigatedTons = Number(((periodKwh * co2Factor) / 1000).toFixed(2));
  const equivalentTrees = Math.round(co2MitigatedTons * treesPerTon);

  const results = {
    dailyGenerationKwh: dailyKwh,
    monthlyGenerationKwh: monthlyKwh,
    annualGenerationKwh: annualKwh,
    periodGenerationKwh: periodKwh,
    estimatedPeriodSavingsInr,
    co2MitigatedTons,
    equivalentTrees,
    disclaimer:
      'Indicative engineering estimates only. Actual energy generation varies with local irradiance, ambient temperature, shading, cleaning schedule, and grid uptime.',
  };

  let savedToDb = false;
  if (isDbConnected()) {
    try {
      let leadId = undefined;
      if (name.length >= 2 && isValidPhone(phone)) {
        const { lead } = await createOrDeduplicateLead({
          name,
          phone,
          email,
          city: location,
          interestedSolution: `Energy Yield Inquiry (${capacityKw} kW)`,
          enquirySource: 'calculator_energy',
        });
        leadId = lead._id;
      }

      await CalculatorLead.create({
        calculatorType: 'energy',
        name: name || 'Energy Calculator Visitor',
        phone,
        email,
        inputs: { capacityKw, location, irradiation, systemEfficiency, performanceRatio, periodYears, tariff },
        results,
        leadId,
      });
      savedToDb = true;
    } catch (err) {
      console.error('[Energy Calc Save Error]', err);
    }
  }

  if (name.length >= 2 || isValidPhone(phone) || email) {
    void pushRecordToGoogleSheets('Calculator Leads', {
      id: generateSafeCode('ECALC'),
      calculatorType: 'energy',
      name: name || 'Energy Calculator Visitor',
      phone,
      email,
      city: location,
      preferredSystem: 'Energy Calculator',
      monthlyBill: '',
      recommendedCapacityKw: capacityKw,
      estimatedMonthlySavingsInr: Math.round(estimatedPeriodSavingsInr / (12 * Math.max(1, periodYears))),
      estimatedInstallationCostInr: '',
    });
  }

  res.json({ ok: true, savedToDb, results });
});

// POST /api/v1/services/requests (Maintenance & Support with photo uploads)
router.post(
  '/services/requests',
  publicSubmissionLimiter,
  uploadSupportPhotosMiddleware.array('photos', 3),
  async (req: Request, res: Response) => {
    if (!ensureDb(res)) return;
    const body = (req.body || {}) as Record<string, unknown>;
    const name = String(body.name || '').trim();
    const mobile = String(body.mobile || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const installationAddress = String(body.installationAddress || '').trim();
    const systemType = String(body.systemType || 'On-Grid').trim();
    const issueCategory = String(body.issueCategory || '').trim();
    const description = String(body.description || '').trim();
    const preferredCallbackTime = String(body.preferredCallbackTime || '').trim();

    if (name.length < 2 || !isValidPhone(mobile) || !installationAddress || !issueCategory || !description) {
      res.status(400).json({
        ok: false,
        message: 'Please complete your name, valid mobile number, installation address, issue category, and description.',
      });
      return;
    }

    const files = (req.files as Express.Multer.File[] | undefined) || [];
    const photoUrls = files.map((f) => `/uploads/support/${f.filename}`);

    try {
      const requestId = generateSafeCode('SR');
      let statusVal = 'Received';

      if (isDbConnected()) {
        const created = await ServiceRequest.create({
          requestId,
          name,
          mobile,
          email,
          installationAddress,
          systemType: ['On-Grid', 'Off-Grid', 'Hybrid', 'Other'].includes(systemType)
            ? systemType
            : 'On-Grid',
          issueCategory,
          description,
          photoUrls,
          preferredCallbackTime,
        });
        statusVal = created.status;
      }

      void pushRecordToGoogleSheets('Service Requests', {
        requestId,
        name,
        mobile,
        email,
        installationAddress,
        systemType,
        issueCategory,
        description,
        preferredCallbackTime,
        status: statusVal,
      });

      res.status(201).json({
        ok: true,
        requestId,
        status: statusVal,
        message: `Service request ${requestId} logged successfully. Save this ID to track progress.`,
      });
    } catch (err) {
      console.error('[Service Request Error]', err);
      res.status(500).json({ ok: false, message: 'Failed to create service request.' });
    }
  },
);

// GET /api/v1/services/requests/track/:requestId
router.get('/services/requests/track/:requestId', async (req: Request, res: Response) => {
  if (!ensureDb(res)) return;
  const requestId = String(req.params.requestId || '').trim().toUpperCase();
  const phoneLast4 = String(req.query.phoneLast4 || '').trim();

  if (!requestId || phoneLast4.length < 4) {
    res.status(400).json({
      ok: false,
      message: 'Please provide both your Service Request ID and the last 4 digits of your registered mobile number.',
    });
    return;
  }

  const doc = (await ServiceRequest.findOne({ requestId }).lean()) as Record<string, unknown> | null;
  if (!doc) {
    res.status(404).json({ ok: false, message: 'No service request found with that ID.' });
    return;
  }

  const digits = normalizePhoneDigits(String(doc.mobile || ''));
  if (!digits.endsWith(phoneLast4)) {
    res.status(403).json({ ok: false, message: 'Mobile verification digits do not match this request.' });
    return;
  }

  res.json({
    ok: true,
    request: {
      requestId: doc.requestId,
      systemType: doc.systemType,
      issueCategory: doc.issueCategory,
      status: doc.status,
      assignedTechnician: doc.assignedTechnician || 'Pending Assignment',
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    },
  });
});

// POST /api/v1/support/tickets
router.post('/support/tickets', publicSubmissionLimiter, async (req: Request, res: Response) => {
  if (!ensureDb(res)) return;
  const body = (req.body || {}) as Record<string, unknown>;
  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const subject = String(body.subject || '').trim();
  const category = String(body.category || 'General Support').trim();
  const message = String(body.message || '').trim();

  if (name.length < 2 || !isValidPhone(phone) || !subject || !message) {
    res.status(400).json({ ok: false, message: 'Please fill in all required support ticket fields.' });
    return;
  }

  const ticketCode = generateSafeCode('TKT');
  if (isDbConnected()) {
    await SupportTicket.create({
      ticketCode,
      name,
      phone,
      email,
      subject,
      category,
      message,
    });
  }

  void pushRecordToGoogleSheets('Support Tickets', {
    ticketCode,
    name,
    phone,
    email,
    subject,
    category,
    message,
    status: 'Open',
  });

  res.status(201).json({
    ok: true,
    ticketCode,
    message: `Support ticket ${ticketCode} created successfully.`,
  });
});

// POST /api/v1/referrals
router.post('/referrals', publicSubmissionLimiter, async (req: Request, res: Response) => {
  if (!ensureDb(res)) return;
  const body = (req.body || {}) as Record<string, unknown>;
  const referrerName = String(body.referrerName || '').trim();
  const referrerPhone = String(body.referrerPhone || '').trim();
  const referrerEmail = String(body.referrerEmail || '').trim().toLowerCase();
  const friendName = String(body.friendName || '').trim();
  const friendPhone = String(body.friendPhone || '').trim();
  const friendCity = String(body.friendCity || 'Lucknow').trim();
  const notes = String(body.notes || '').trim();

  if (
    referrerName.length < 2 ||
    !isValidPhone(referrerPhone) ||
    friendName.length < 2 ||
    !isValidPhone(friendPhone)
  ) {
    res.status(400).json({
      ok: false,
      message: 'Please provide valid names and 10-digit phone numbers for both you and your referred contact.',
    });
    return;
  }

  const referralId = generateSafeCode('REF');
  if (isDbConnected()) {
    await ReferralApplication.create({
      referralId,
      referrerName,
      referrerPhone,
      referrerEmail,
      friendName,
      friendPhone,
      friendCity,
      notes,
    });
  }

  void pushRecordToGoogleSheets('Referrals', {
    referralId,
    referrerName,
    referrerPhone,
    referrerEmail,
    friendName,
    friendPhone,
    friendCity,
    notes,
    status: 'Registered',
  });

  res.status(201).json({
    ok: true,
    referralId,
    message: `Referral registered with ID ${referralId}. Thank you for recommending Satya Solar Solution!`,
  });
});

// POST /api/v1/partners/apply
router.post('/partners/apply', publicSubmissionLimiter, async (req: Request, res: Response) => {
  if (!ensureDb(res)) return;
  const body = (req.body || {}) as Record<string, unknown>;
  const businessName = String(body.businessName || '').trim();
  const contactPerson = String(body.contactPerson || '').trim();
  const phone = String(body.phone || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const city = String(body.city || '').trim();
  const state = String(body.state || 'Uttar Pradesh').trim();
  const businessType = String(body.businessType || '').trim();
  const experience = String(body.experience || '').trim();
  const message = String(body.message || '').trim();

  if (
    !businessName ||
    !contactPerson ||
    !isValidPhone(phone) ||
    !isValidEmail(email) ||
    !city ||
    !businessType
  ) {
    res.status(400).json({
      ok: false,
      message: 'Please complete all required business, contact, email, phone, and city fields.',
    });
    return;
  }

  let partnerAppId: unknown = generateSafeCode('PTR');
  if (isDbConnected()) {
    const appDoc = await ChannelPartnerApplication.create({
      businessName,
      contactPerson,
      phone,
      email,
      city,
      state,
      businessType,
      experience,
      message,
    });
    partnerAppId = appDoc._id;
  }

  void pushRecordToGoogleSheets('Channel Partners', {
    id: String(partnerAppId),
    businessName,
    contactPerson,
    phone,
    email,
    city,
    state,
    businessType,
    experience,
    message,
    status: 'Pending',
  });

  res.status(201).json({
    ok: true,
    applicationId: partnerAppId,
    message: 'Your channel partner application has been submitted for review.',
  });
});

// POST /api/v1/careers/apply
router.post(
  '/careers/apply',
  publicSubmissionLimiter,
  uploadResumeMiddleware.single('resume'),
  async (req: Request, res: Response) => {
    if (!ensureDb(res)) return;
    const body = (req.body || {}) as Record<string, unknown>;
    const careerId = String(body.careerId || '').trim();
    const jobTitle = String(body.jobTitle || 'General Application').trim();
    const applicantName = String(body.applicantName || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || '').trim();
    const city = String(body.city || 'Lucknow').trim();
    const experienceYears = String(body.experienceYears || '').trim();
    const coverNote = String(body.coverNote || '').trim();

    if (applicantName.length < 2 || !isValidEmail(email) || !isValidPhone(phone)) {
      res.status(400).json({
        ok: false,
        message: 'Please enter a valid name, email address, and 10-digit phone number.',
      });
      return;
    }

    const resumeUrl = req.file ? `/uploads/resumes/${req.file.filename}` : '';
    let applicationId: unknown = generateSafeCode('JOB');

    if (isDbConnected()) {
      let validCareerId = undefined;
      if (careerId) {
        const exists = await Career.findById(careerId).select('_id').lean();
        if (exists) validCareerId = exists._id;
      }

      const application = await JobApplication.create({
        careerId: validCareerId,
        jobTitle,
        applicantName,
        email,
        phone,
        city,
        experienceYears,
        coverNote,
        resumeUrl,
      });
      applicationId = application._id;
    }

    void pushRecordToGoogleSheets('Job Applications', {
      id: String(applicationId),
      jobTitle,
      applicantName,
      email,
      phone,
      city,
      experienceYears,
      coverNote,
      resumeUrl,
      status: 'Submitted',
    });

    res.status(201).json({
      ok: true,
      applicationId,
      message: 'Your job application has been submitted successfully.',
    });
  },
);

// POST /api/v1/newsletter
router.post('/newsletter', publicSubmissionLimiter, async (req: Request, res: Response) => {
  if (!ensureDb(res)) return;
  const email = String((req.body as Record<string, unknown>)?.email || '').trim().toLowerCase();
  if (!isValidEmail(email)) {
    res.status(400).json({ ok: false, message: 'Please enter a valid email address.' });
    return;
  }

  if (isDbConnected()) {
    await NewsletterSubscriber.findOneAndUpdate(
      { email },
      { email, status: 'Subscribed' },
      { upsert: true, new: true },
    );
  }

  void pushRecordToGoogleSheets('Newsletter', {
    email,
    source: 'website_footer',
    status: 'Subscribed',
  });

  res.status(201).json({ ok: true, message: 'Subscribed to Satya Solar Solution updates.' });
});

// POST /api/v1/chatbot/message
router.post('/chatbot/message', publicSubmissionLimiter, async (req: Request, res: Response) => {
  const body = (req.body || {}) as Record<string, unknown>;
  const message = String(body.message || '').trim();
  const visitorName = String(body.name || '').trim();
  const visitorPhone = String(body.phone || '').trim();
  const category = String(body.customerCategory || 'Residential').trim();

  if (!message) {
    res.status(400).json({ ok: false, message: 'Please enter a question or topic.' });
    return;
  }

  // Optional lead capture directly inside chatbot
  if (visitorName.length >= 2 && isValidPhone(visitorPhone)) {
    if (isDbConnected()) {
      try {
        await createOrDeduplicateLead({
          name: visitorName,
          phone: visitorPhone,
          customerCategory: category,
          interestedSolution: 'Chatbot Solar Inquiry',
          enquirySource: 'chatbot',
          message,
        });
      } catch {
        // Non-blocking lead log
      }
    }

    void pushRecordToGoogleSheets('Leads', {
      id: generateSafeCode('CHAT'),
      name: visitorName,
      phone: visitorPhone,
      email: '',
      city: 'Lucknow',
      state: 'Uttar Pradesh',
      customerCategory: category,
      interestedSolution: 'Chatbot Solar Inquiry',
      monthlyElectricityBill: '',
      rooftopAreaSqFt: '',
      preferredDate: '',
      enquirySource: 'chatbot',
      status: 'New',
      message,
    });
  }

  try {
    const result = await generateChatbotResponse(message);
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(502).json({
      ok: false,
      message: err instanceof Error ? err.message : 'Unable to answer right now.',
    });
  }
});

export default router;
