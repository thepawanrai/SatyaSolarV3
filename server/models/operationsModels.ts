import mongoose, { Schema } from 'mongoose';

// 5. ServiceRequests
const serviceRequestSchema = new Schema(
  {
    requestId: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, trim: true, index: true },
    email: { type: String, trim: true, lowercase: true, default: '' },
    installationAddress: { type: String, required: true, trim: true },
    systemType: { type: String, enum: ['On-Grid', 'Off-Grid', 'Hybrid', 'Other'], default: 'On-Grid' },
    issueCategory: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    photoUrls: [{ type: String, trim: true }],
    preferredCallbackTime: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['Received', 'Under Review', 'Assigned', 'In Progress', 'Resolved', 'Closed'],
      default: 'Received',
      index: true,
    },
    assignedTechnician: { type: String, trim: true, default: '' },
    internalNotes: [{ text: String, author: String, createdAt: { type: Date, default: Date.now } }],
  },
  { timestamps: true },
);

// 14. Careers
const careerSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    department: { type: String, trim: true, default: 'Engineering' },
    location: { type: String, trim: true, default: 'Lucknow, Uttar Pradesh' },
    employmentType: {
      type: String,
      enum: ['Full-Time', 'Part-Time', 'Contract', 'Internship'],
      default: 'Full-Time',
    },
    experience: { type: String, trim: true, default: '' },
    description: { type: String, required: true, trim: true },
    requirements: [{ type: String, trim: true }],
    status: { type: String, enum: ['open', 'closed'], default: 'open', index: true },
  },
  { timestamps: true },
);

// 15. JobApplications
const jobApplicationSchema = new Schema(
  {
    careerId: { type: Schema.Types.ObjectId, ref: 'Career', index: true },
    jobTitle: { type: String, required: true, trim: true },
    applicantName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    city: { type: String, trim: true, default: 'Lucknow' },
    experienceYears: { type: String, trim: true, default: '' },
    coverNote: { type: String, trim: true, default: '' },
    resumeUrl: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['Submitted', 'Shortlisted', 'Interviewing', 'Offered', 'Rejected'],
      default: 'Submitted',
      index: true,
    },
  },
  { timestamps: true },
);

// 16. ChannelPartnerApplications
const channelPartnerApplicationSchema = new Schema(
  {
    businessName: { type: String, required: true, trim: true },
    contactPerson: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true, index: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true, default: 'Uttar Pradesh' },
    businessType: { type: String, required: true, trim: true },
    experience: { type: String, trim: true, default: '' },
    message: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['Pending', 'Under Review', 'Approved', 'Rejected'],
      default: 'Pending',
      index: true,
    },
    adminNotes: { type: String, trim: true, default: '' },
  },
  { timestamps: true },
);

// 17. ReferralApplications
const referralApplicationSchema = new Schema(
  {
    referralId: { type: String, required: true, unique: true, index: true },
    referrerName: { type: String, required: true, trim: true },
    referrerPhone: { type: String, required: true, trim: true },
    referrerEmail: { type: String, trim: true, lowercase: true, default: '' },
    friendName: { type: String, required: true, trim: true },
    friendPhone: { type: String, required: true, trim: true },
    friendCity: { type: String, trim: true, default: 'Lucknow' },
    notes: { type: String, trim: true, default: '' },
    rewardNote: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['Registered', 'Contacted', 'Qualified', 'Converted', 'Reward Approved', 'Closed'],
      default: 'Registered',
      index: true,
    },
  },
  { timestamps: true },
);

// 18. Partners (Technology, Manufacturing, Product, Financial, Service, Strategic)
const partnerSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Technology', 'Manufacturing', 'Product', 'Financial', 'Service', 'Strategic'],
      required: true,
      index: true,
    },
    logoUrl: { type: String, trim: true, default: '' },
    websiteUrl: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    isVerified: { type: Boolean, default: false, index: true },
    isPublished: { type: Boolean, default: false, index: true },
  },
  { timestamps: true },
);

// 22. SupportTickets
const supportTicketSchema = new Schema(
  {
    ticketCode: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true, default: '' },
    subject: { type: String, required: true, trim: true },
    category: { type: String, trim: true, default: 'General Support' },
    message: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['Open', 'In Progress', 'Resolved', 'Closed'],
      default: 'Open',
      index: true,
    },
    adminResponse: { type: String, trim: true, default: '' },
  },
  { timestamps: true },
);

// Media & Awards repository
const mediaAwardSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    entryType: {
      type: String,
      enum: ['Media Article', 'News Coverage', 'Press Release', 'Award', 'Recognition'],
      default: 'Press Release',
      index: true,
    },
    sourceOrIssuer: { type: String, trim: true, default: '' },
    publishedDate: { type: String, trim: true, default: '' },
    summary: { type: String, trim: true, default: '' },
    linkUrl: { type: String, trim: true, default: '' },
    isVerified: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: false, index: true },
  },
  { timestamps: true },
);

export const ServiceRequest =
  mongoose.models.ServiceRequest || mongoose.model('ServiceRequest', serviceRequestSchema, 'servicerequests');
export const Career = mongoose.models.Career || mongoose.model('Career', careerSchema, 'careers');
export const JobApplication =
  mongoose.models.JobApplication || mongoose.model('JobApplication', jobApplicationSchema, 'jobapplications');
export const ChannelPartnerApplication =
  mongoose.models.ChannelPartnerApplication ||
  mongoose.model('ChannelPartnerApplication', channelPartnerApplicationSchema, 'channelpartnerapplications');
export const ReferralApplication =
  mongoose.models.ReferralApplication ||
  mongoose.model('ReferralApplication', referralApplicationSchema, 'referralapplications');
export const Partner = mongoose.models.Partner || mongoose.model('Partner', partnerSchema, 'partners');
export const SupportTicket =
  mongoose.models.SupportTicket || mongoose.model('SupportTicket', supportTicketSchema, 'supporttickets');
export const MediaAward =
  mongoose.models.MediaAward || mongoose.model('MediaAward', mediaAwardSchema, 'mediaawards');
