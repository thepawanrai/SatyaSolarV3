import mongoose, { Schema } from 'mongoose';

export const LEAD_STATUSES = [
  'New',
  'Contacted',
  'Qualified',
  'Proposal Sent',
  'Negotiation',
  'Converted',
  'Lost',
] as const;

// 1. AdminUsers
const adminUserSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: ['super_admin', 'admin', 'editor'],
      default: 'admin',
      index: true,
    },
    isActive: { type: Boolean, default: true },
    lastLoginAt: { type: Date },
    resetTokenHash: { type: String, select: false },
    resetTokenExpiresAt: { type: Date, select: false },
  },
  { timestamps: true },
);

// 2. Leads (Unified CRM pipeline)
const leadSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, index: true },
    email: { type: String, trim: true, lowercase: true, default: '' },
    city: { type: String, trim: true, default: 'Lucknow', index: true },
    state: { type: String, trim: true, default: 'Uttar Pradesh' },
    customerCategory: {
      type: String,
      enum: ['Residential', 'Commercial', 'Industrial', 'Agricultural', 'Institutional', 'Government', 'Other'],
      default: 'Residential',
      index: true,
    },
    interestedSolution: { type: String, trim: true, default: 'Custom Solar' },
    monthlyElectricityBill: { type: Number, min: 0 },
    rooftopAreaSqFt: { type: Number, min: 0 },
    preferredDate: { type: String, trim: true, default: '' },
    enquirySource: {
      type: String,
      enum: [
        'contact_form',
        'site_visit_form',
        'hero_cta',
        'calculator_installation',
        'calculator_energy',
        'exit_intent_popup',
        'chatbot',
        'manual_admin',
      ],
      default: 'contact_form',
      index: true,
    },
    status: {
      type: String,
      enum: LEAD_STATUSES,
      default: 'New',
      index: true,
    },
    assignedTeamMember: { type: String, trim: true, default: '' },
    followUpDate: { type: Date, index: true },
    notes: [
      {
        text: { type: String, required: true, trim: true },
        author: { type: String, default: 'Admin' },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    message: { type: String, trim: true, default: '' },
    dedupeKey: { type: String, index: true },
  },
  { timestamps: true },
);
leadSchema.index({ name: 'text', phone: 'text', email: 'text', city: 'text' });

// 3. ContactEnquiries
const contactEnquirySchema = new Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    mobile: { type: String, required: true, trim: true, index: true },
    email: { type: String, trim: true, lowercase: true, default: '' },
    city: { type: String, trim: true, default: 'Lucknow' },
    customerCategory: { type: String, trim: true, default: 'Residential' },
    interestedService: { type: String, trim: true, default: 'Solar Consultation' },
    monthlyBill: { type: Number, min: 0 },
    rooftopArea: { type: Number, min: 0 },
    preferredDate: { type: String, trim: true, default: '' },
    message: { type: String, trim: true, default: '' },
    source: { type: String, trim: true, default: 'contact_form', index: true },
    leadId: { type: Schema.Types.ObjectId, ref: 'Lead' },
    status: { type: String, enum: ['New', 'Reviewed', 'Archived'], default: 'New', index: true },
  },
  { timestamps: true },
);

// 4. CalculatorLeads
const calculatorLeadSchema = new Schema(
  {
    calculatorType: {
      type: String,
      enum: ['installation', 'energy'],
      required: true,
      index: true,
    },
    name: { type: String, trim: true, default: 'Anonymous Visitor' },
    phone: { type: String, trim: true, default: '', index: true },
    email: { type: String, trim: true, lowercase: true, default: '' },
    inputs: { type: Schema.Types.Mixed, required: true },
    results: { type: Schema.Types.Mixed, required: true },
    leadId: { type: Schema.Types.ObjectId, ref: 'Lead' },
  },
  { timestamps: true },
);

// 19. NewsletterSubscribers
const newsletterSubscriberSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    source: { type: String, default: 'website_footer' },
    status: { type: String, enum: ['Subscribed', 'Unsubscribed'], default: 'Subscribed' },
  },
  { timestamps: true },
);

export const AdminUser = mongoose.models.AdminUser || mongoose.model('AdminUser', adminUserSchema, 'adminusers');
export const Lead = mongoose.models.Lead || mongoose.model('Lead', leadSchema, 'leads');
export const ContactEnquiry =
  mongoose.models.ContactEnquiry || mongoose.model('ContactEnquiry', contactEnquirySchema, 'contactenquiries');
export const CalculatorLead =
  mongoose.models.CalculatorLead || mongoose.model('CalculatorLead', calculatorLeadSchema, 'calculatorleads');
export const NewsletterSubscriber =
  mongoose.models.NewsletterSubscriber ||
  mongoose.model('NewsletterSubscriber', newsletterSubscriberSchema, 'newslettersubscribers');
