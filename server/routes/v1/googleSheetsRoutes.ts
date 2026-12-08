import crypto from 'node:crypto';
import { Router } from 'express';
import type { Request, Response } from 'express';
import { isDbConnected } from '../../config/db.ts';
import { serverEnv } from '../../config/env.ts';
import {
  AdminUser,
  CalculatorLead,
  ChannelPartnerApplication,
  ContactEnquiry,
  JobApplication,
  Lead,
  NewsletterSubscriber,
  ReferralApplication,
  ServiceRequest,
  SupportTicket,
} from '../../models/index.ts';
import { verifyAdminToken } from '../../utils/security.ts';

const router = Router();

function constantTimeMatch(provided: string, expected: string): boolean {
  if (!provided || !expected) return false;
  const a = crypto.createHash('sha256').update(provided).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

async function authorizeGoogleSheetsCaller(req: Request): Promise<boolean> {
  const headerSyncKey = String(req.headers['x-sync-key'] || '').trim();
  const authHeader = String(req.headers.authorization || '').trim();
  const bearerToken = authHeader.startsWith('Bearer ')
    ? authHeader.slice('Bearer '.length).trim()
    : '';

  const candidateSyncKey = headerSyncKey || bearerToken;

  if (
    serverEnv.googleSheetsSyncKey &&
    candidateSyncKey &&
    constantTimeMatch(candidateSyncKey, serverEnv.googleSheetsSyncKey)
  ) {
    return true;
  }

  if (bearerToken) {
    try {
      const decoded = verifyAdminToken(bearerToken);
      if (decoded.role !== 'super_admin' && decoded.role !== 'admin') {
        return false;
      }
      if (!decoded.isEnvAdmin && isDbConnected()) {
        const dbUser = await AdminUser.findById(decoded.sub).select('isActive').lean();
        if (!dbUser || !(dbUser as { isActive?: boolean }).isActive) {
          return false;
        }
      }
      return true;
    } catch {
      return false;
    }
  }

  return false;
}

function toIsoString(val: unknown): string {
  if (!val) return '';
  const d = new Date(String(val));
  return Number.isNaN(d.getTime()) ? String(val) : d.toISOString();
}

// GET /api/v1/integrations/google-sheets/export
router.get('/export', async (req: Request, res: Response) => {
  const authorized = await authorizeGoogleSheetsCaller(req);
  if (!authorized) {
    res.status(401).json({
      ok: false,
      message: 'Unauthorized. Provide a valid x-sync-key or Admin Bearer token.',
    });
    return;
  }

  if (!isDbConnected()) {
    res.status(503).json({
      ok: false,
      dbConnected: false,
      message: 'MongoDB is not connected yet. Configure MONGODB_URI to export stored website records.',
    });
    return;
  }

  try {
    const [
      leads,
      contactEnquiries,
      calculatorLeads,
      serviceRequests,
      supportTickets,
      jobApplications,
      channelPartners,
      referrals,
      newsletter,
    ] = await Promise.all([
      Lead.find().sort({ createdAt: -1 }).limit(2000).lean(),
      ContactEnquiry.find().sort({ createdAt: -1 }).limit(2000).lean(),
      CalculatorLead.find().sort({ createdAt: -1 }).limit(2000).lean(),
      ServiceRequest.find().sort({ createdAt: -1 }).limit(2000).lean(),
      SupportTicket.find().sort({ createdAt: -1 }).limit(2000).lean(),
      JobApplication.find().sort({ createdAt: -1 }).limit(2000).lean(),
      ChannelPartnerApplication.find().sort({ createdAt: -1 }).limit(2000).lean(),
      ReferralApplication.find().sort({ createdAt: -1 }).limit(2000).lean(),
      NewsletterSubscriber.find().sort({ createdAt: -1 }).limit(2000).lean(),
    ]);

    res.json({
      ok: true,
      exportedAt: new Date().toISOString(),
      sheets: {
        Leads: (leads as Array<Record<string, unknown>>).map((row) => ({
          id: String(row._id || ''),
          name: row.name || '',
          phone: row.phone || '',
          email: row.email || '',
          city: row.city || '',
          state: row.state || '',
          customerCategory: row.customerCategory || '',
          interestedSolution: row.interestedSolution || '',
          monthlyElectricityBill: row.monthlyElectricityBill ?? '',
          rooftopAreaSqFt: row.rooftopAreaSqFt ?? '',
          preferredDate: row.preferredDate || '',
          enquirySource: row.enquirySource || '',
          status: row.status || '',
          assignedTeamMember: row.assignedTeamMember || '',
          followUpDate: toIsoString(row.followUpDate),
          message: row.message || '',
          createdAt: toIsoString(row.createdAt),
        })),
        'Contact Enquiries': (contactEnquiries as Array<Record<string, unknown>>).map((row) => ({
          id: String(row._id || ''),
          fullName: row.fullName || '',
          mobile: row.mobile || '',
          email: row.email || '',
          city: row.city || '',
          customerCategory: row.customerCategory || '',
          interestedService: row.interestedService || '',
          monthlyBill: row.monthlyBill ?? '',
          rooftopArea: row.rooftopArea ?? '',
          preferredDate: row.preferredDate || '',
          message: row.message || '',
          source: row.source || '',
          status: row.status || '',
          createdAt: toIsoString(row.createdAt),
        })),
        'Calculator Leads': (calculatorLeads as Array<Record<string, unknown>>).map((row) => {
          const inputs = (row.inputs || {}) as Record<string, unknown>;
          const results = (row.results || {}) as Record<string, unknown>;
          return {
            id: String(row._id || ''),
            calculatorType: row.calculatorType || '',
            name: row.name || '',
            phone: row.phone || '',
            email: row.email || '',
            city: inputs.city || inputs.location || '',
            preferredSystem: inputs.preferredSystem || '',
            monthlyBill: inputs.monthlyBill ?? '',
            recommendedCapacityKw: results.recommendedCapacityKw ?? inputs.capacityKw ?? '',
            estimatedMonthlySavingsInr: results.estimatedMonthlySavingsInr ?? '',
            estimatedInstallationCostInr: results.estimatedInstallationCostInr ?? '',
            createdAt: toIsoString(row.createdAt),
          };
        }),
        'Service Requests': (serviceRequests as Array<Record<string, unknown>>).map((row) => ({
          id: String(row._id || ''),
          requestId: row.requestId || '',
          name: row.name || '',
          mobile: row.mobile || '',
          email: row.email || '',
          installationAddress: row.installationAddress || '',
          systemType: row.systemType || '',
          issueCategory: row.issueCategory || '',
          description: row.description || '',
          preferredCallbackTime: row.preferredCallbackTime || '',
          status: row.status || '',
          assignedTechnician: row.assignedTechnician || '',
          createdAt: toIsoString(row.createdAt),
        })),
        'Support Tickets': (supportTickets as Array<Record<string, unknown>>).map((row) => ({
          id: String(row._id || ''),
          ticketCode: row.ticketCode || '',
          name: row.name || '',
          phone: row.phone || '',
          email: row.email || '',
          subject: row.subject || '',
          category: row.category || '',
          message: row.message || '',
          status: row.status || '',
          adminResponse: row.adminResponse || '',
          createdAt: toIsoString(row.createdAt),
        })),
        'Job Applications': (jobApplications as Array<Record<string, unknown>>).map((row) => ({
          id: String(row._id || ''),
          jobTitle: row.jobTitle || '',
          applicantName: row.applicantName || '',
          email: row.email || '',
          phone: row.phone || '',
          city: row.city || '',
          experienceYears: row.experienceYears || '',
          coverNote: row.coverNote || '',
          resumeUrl: row.resumeUrl || '',
          status: row.status || '',
          createdAt: toIsoString(row.createdAt),
        })),
        'Channel Partners': (channelPartners as Array<Record<string, unknown>>).map((row) => ({
          id: String(row._id || ''),
          businessName: row.businessName || '',
          contactPerson: row.contactPerson || '',
          phone: row.phone || '',
          email: row.email || '',
          city: row.city || '',
          state: row.state || '',
          businessType: row.businessType || '',
          experience: row.experience || '',
          message: row.message || '',
          status: row.status || '',
          createdAt: toIsoString(row.createdAt),
        })),
        Referrals: (referrals as Array<Record<string, unknown>>).map((row) => ({
          id: String(row._id || ''),
          referralId: row.referralId || '',
          referrerName: row.referrerName || '',
          referrerPhone: row.referrerPhone || '',
          referrerEmail: row.referrerEmail || '',
          friendName: row.friendName || '',
          friendPhone: row.friendPhone || '',
          friendCity: row.friendCity || '',
          notes: row.notes || '',
          rewardNote: row.rewardNote || '',
          status: row.status || '',
          createdAt: toIsoString(row.createdAt),
        })),
        Newsletter: (newsletter as Array<Record<string, unknown>>).map((row) => ({
          id: String(row._id || ''),
          email: row.email || '',
          source: row.source || '',
          status: row.status || '',
          createdAt: toIsoString(row.createdAt),
        })),
      },
    });
  } catch (err) {
    console.error('[Google Sheets Export Error]', err);
    res.status(500).json({ ok: false, message: 'Failed to export records for Google Sheets.' });
  }
});

export default router;
