import { useState } from 'react';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import { SeoMeta } from '../../components/seo/SeoMeta';
import { AdminLoginPage } from './AdminLoginPage';
import { AdminLayout, type AdminSectionId } from './AdminLayout';
import { AdminOverviewView } from './AdminOverviewView';
import { AdminLeadsView } from './AdminLeadsView';
import { AdminResourceManager, type ResourceConfig } from './AdminResourceManager';
import { AdminSettingsView } from './AdminSettingsViews';

const RESOURCE_CONFIGS: Partial<Record<AdminSectionId, ResourceConfig>> = {
  'contact-enquiries': {
    endpoint: '/api/v1/admin/contact-enquiries',
    title: 'Contact Enquiries',
    subtitle: 'All enquiries submitted via Contact, Hero, and Site Visit forms',
    allowCreate: false,
    filterParam: { key: 'status', label: 'Status', options: ['New', 'Reviewed', 'Archived'] },
    columns: [
      { key: 'fullName', label: 'Full Name' },
      { key: 'mobile', label: 'Mobile' },
      { key: 'city', label: 'City' },
      { key: 'interestedService', label: 'Interested Service' },
      { key: 'source', label: 'Source' },
      { key: 'status', label: 'Status' },
    ],
    fields: [
      { key: 'fullName', label: 'Full Name', type: 'text', required: true },
      { key: 'mobile', label: 'Mobile', type: 'text', required: true },
      { key: 'email', label: 'Email', type: 'text' },
      { key: 'city', label: 'City', type: 'text' },
      { key: 'interestedService', label: 'Interested Service', type: 'text' },
      { key: 'message', label: 'Message', type: 'textarea' },
      { key: 'status', label: 'Review Status', type: 'select', options: ['New', 'Reviewed', 'Archived'] },
    ],
  },
  'calculator-leads': {
    endpoint: '/api/v1/admin/calculator-leads',
    title: 'Calculator Submissions & Leads',
    subtitle: 'Solar Installation & Solar Energy Calculator sessions and saved leads',
    allowCreate: false,
    filterParam: { key: 'calculatorType', label: 'Type', options: ['installation', 'energy'] },
    columns: [
      { key: 'calculatorType', label: 'Calculator Type' },
      { key: 'name', label: 'Visitor Name' },
      { key: 'phone', label: 'Mobile' },
      { key: 'email', label: 'Email' },
    ],
    fields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'phone', label: 'Phone', type: 'text' },
      { key: 'email', label: 'Email', type: 'text' },
    ],
  },
  'service-requests': {
    endpoint: '/api/v1/admin/service-requests',
    title: 'Maintenance & Service Requests',
    subtitle: 'Customer service tickets, technician assignment, and live status tracking',
    allowCreate: true,
    filterParam: {
      key: 'status',
      label: 'Status',
      options: ['Received', 'Under Review', 'Assigned', 'In Progress', 'Resolved', 'Closed'],
    },
    columns: [
      { key: 'requestId', label: 'Request ID' },
      { key: 'name', label: 'Customer' },
      { key: 'mobile', label: 'Mobile' },
      { key: 'issueCategory', label: 'Issue' },
      { key: 'assignedTechnician', label: 'Technician' },
      { key: 'status', label: 'Status' },
    ],
    fields: [
      { key: 'requestId', label: 'Request ID', type: 'text', required: true },
      { key: 'name', label: 'Customer Name', type: 'text', required: true },
      { key: 'mobile', label: 'Mobile', type: 'text', required: true },
      { key: 'installationAddress', label: 'Installation Address', type: 'text', required: true },
      { key: 'systemType', label: 'System Type', type: 'select', options: ['On-Grid', 'Off-Grid', 'Hybrid', 'Other'] },
      { key: 'issueCategory', label: 'Issue Category', type: 'text', required: true },
      { key: 'description', label: 'Description', type: 'textarea', required: true },
      { key: 'assignedTechnician', label: 'Assigned Technician', type: 'text' },
      {
        key: 'status',
        label: 'Status',
        type: 'select',
        options: ['Received', 'Under Review', 'Assigned', 'In Progress', 'Resolved', 'Closed'],
      },
    ],
  },
  'support-tickets': {
    endpoint: '/api/v1/admin/support-tickets',
    title: 'Customer Support Tickets',
    subtitle: 'Track and respond to Help Center and post-installation support tickets',
    filterParam: { key: 'status', label: 'Status', options: ['Open', 'In Progress', 'Resolved', 'Closed'] },
    columns: [
      { key: 'ticketCode', label: 'Ticket Code' },
      { key: 'name', label: 'Name' },
      { key: 'subject', label: 'Subject' },
      { key: 'status', label: 'Status' },
    ],
    fields: [
      { key: 'ticketCode', label: 'Ticket Code', type: 'text', required: true },
      { key: 'name', label: 'Customer Name', type: 'text', required: true },
      { key: 'phone', label: 'Phone', type: 'text', required: true },
      { key: 'subject', label: 'Subject', type: 'text', required: true },
      { key: 'message', label: 'Message', type: 'textarea', required: true },
      { key: 'adminResponse', label: 'Admin Response', type: 'textarea' },
      { key: 'status', label: 'Status', type: 'select', options: ['Open', 'In Progress', 'Resolved', 'Closed'] },
    ],
  },
  blogs: {
    endpoint: '/api/v1/admin/blogs',
    title: 'Blog Management',
    subtitle: 'Publish, draft, schedule, and optimize editorial articles for Lucknow solar readers',
    filterParam: { key: 'status', label: 'Status', options: ['draft', 'published', 'scheduled'] },
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'category', label: 'Category' },
      { key: 'status', label: 'Status' },
      { key: 'isFeatured', label: 'Featured' },
      { key: 'readTime', label: 'Read Time' },
    ],
    fields: [
      { key: 'title', label: 'Article Title', type: 'text', required: true },
      { key: 'slug', label: 'URL Slug', type: 'text', required: true, placeholder: 'solar-panel-lucknow-guide' },
      { key: 'category', label: 'Category', type: 'text', required: true },
      { key: 'author', label: 'Author', type: 'text' },
      { key: 'readTime', label: 'Read Time', type: 'text' },
      { key: 'featuredImage', label: 'Featured Image', type: 'image' },
      { key: 'excerpt', label: 'Excerpt', type: 'textarea' },
      { key: 'content', label: 'Full Content', type: 'textarea' },
      { key: 'status', label: 'Publication Status', type: 'select', options: ['draft', 'published', 'scheduled'] },
      { key: 'statusLabel', label: 'Public Status Badge Label', type: 'text' },
      { key: 'isFeatured', label: 'Featured Article', type: 'checkbox' },
      { key: 'seoTitle', label: 'SEO Meta Title', type: 'text' },
      { key: 'seoDescription', label: 'SEO Meta Description', type: 'textarea' },
      { key: 'disclaimer', label: 'Editorial Disclaimer', type: 'textarea' },
    ],
  },
  'blog-categories': {
    endpoint: '/api/v1/admin/blog-categories',
    title: 'Blog Categories',
    subtitle: 'Organize solar education and regional policy categories',
    columns: [
      { key: 'name', label: 'Category Name' },
      { key: 'slug', label: 'Slug' },
      { key: 'description', label: 'Description' },
    ],
    fields: [
      { key: 'name', label: 'Category Name', type: 'text', required: true },
      { key: 'slug', label: 'Slug', type: 'text', required: true },
      { key: 'description', label: 'Description', type: 'textarea' },
    ],
  },
  pages: {
    endpoint: '/api/v1/admin/pages',
    title: 'Page & Content Management',
    subtitle: 'Manage dynamic page titles, hero banners, subtitles, CTAs, and page SEO',
    filterParam: { key: 'pageType', label: 'Page Type', options: ['standard', 'homepage', 'warranty', 'legal', 'seo'] },
    columns: [
      { key: 'slug', label: 'Slug' },
      { key: 'pageType', label: 'Type' },
      { key: 'title', label: 'Title' },
      { key: 'seoTitle', label: 'SEO Title' },
      { key: 'isPublished', label: 'Published' },
    ],
    fields: [
      { key: 'slug', label: 'Slug', type: 'text', required: true },
      { key: 'pageType', label: 'Page Type', type: 'select', options: ['standard', 'homepage', 'warranty', 'legal', 'seo'] },
      { key: 'title', label: 'Page Title', type: 'text', required: true },
      { key: 'kicker', label: 'Kicker Label', type: 'text' },
      { key: 'subtitle', label: 'Subtitle', type: 'textarea' },
      { key: 'heroImage', label: 'Hero Image', type: 'image' },
      { key: 'ctaLabel', label: 'Primary CTA Text', type: 'text' },
      { key: 'seoTitle', label: 'SEO Title', type: 'text' },
      { key: 'seoDescription', label: 'SEO Description', type: 'textarea' },
      { key: 'isPublished', label: 'Published', type: 'checkbox' },
    ],
  },
  'warranty-content': {
    endpoint: '/api/v1/admin/pages',
    title: 'Warranty & Guarantee Content',
    subtitle: 'Update official warranty-guarantee copy, manufacturer OEM notes, and workmanship terms',
    fixedQuery: { pageType: 'warranty' },
    columns: [
      { key: 'slug', label: 'Slug' },
      { key: 'title', label: 'Title' },
      { key: 'subtitle', label: 'Summary' },
      { key: 'isPublished', label: 'Published' },
    ],
    fields: [
      { key: 'slug', label: 'Slug (warranty-guarantee)', type: 'text', required: true },
      { key: 'pageType', label: 'Page Type', type: 'select', options: ['warranty'] },
      { key: 'title', label: 'Heading', type: 'text', required: true },
      { key: 'kicker', label: 'Kicker', type: 'text' },
      { key: 'subtitle', label: 'Subtitle / Summary', type: 'textarea' },
      { key: 'seoTitle', label: 'SEO Title', type: 'text' },
      { key: 'seoDescription', label: 'SEO Description', type: 'textarea' },
      { key: 'isPublished', label: 'Published', type: 'checkbox' },
    ],
  },
  'legal-content': {
    endpoint: '/api/v1/admin/pages',
    title: 'Legal & Compliance Pages',
    subtitle: 'Manage Privacy Policy, Terms & Conditions, and Cancellation Policy',
    fixedQuery: { pageType: 'legal' },
    columns: [
      { key: 'slug', label: 'Slug' },
      { key: 'title', label: 'Document Title' },
      { key: 'effectiveDate', label: 'Effective Date' },
      { key: 'lastUpdatedDate', label: 'Last Updated' },
    ],
    fields: [
      { key: 'slug', label: 'Slug (privacy-policy / terms-and-conditions / cancellation-policy)', type: 'text', required: true },
      { key: 'pageType', label: 'Page Type', type: 'select', options: ['legal'] },
      { key: 'title', label: 'Document Title', type: 'text', required: true },
      { key: 'subtitle', label: 'Intro Summary', type: 'textarea' },
      { key: 'effectiveDate', label: 'Effective Date', type: 'text' },
      { key: 'lastUpdatedDate', label: 'Last Updated Date', type: 'text' },
      { key: 'seoTitle', label: 'SEO Title', type: 'text' },
      { key: 'seoDescription', label: 'SEO Description', type: 'textarea' },
      { key: 'isPublished', label: 'Published', type: 'checkbox' },
    ],
  },
  portfolio: {
    endpoint: '/api/v1/admin/portfolio',
    title: 'Solar Project Portfolio',
    subtitle: 'Publish verified Residential, Commercial, Industrial, Agricultural, and Govt installations',
    filterParam: {
      key: 'category',
      label: 'Category',
      options: ['Residential', 'Commercial', 'Industrial', 'Agricultural', 'Institutional', 'Government'],
    },
    columns: [
      { key: 'title', label: 'Project Title' },
      { key: 'category', label: 'Category' },
      { key: 'location', label: 'Location' },
      { key: 'systemCapacityKw', label: 'Capacity' },
      { key: 'isPublished', label: 'Published' },
    ],
    fields: [
      { key: 'title', label: 'Project Title', type: 'text', required: true },
      { key: 'slug', label: 'Slug', type: 'text', required: true },
      {
        key: 'category',
        label: 'Category',
        type: 'select',
        options: ['Residential', 'Commercial', 'Industrial', 'Agricultural', 'Institutional', 'Government'],
      },
      { key: 'location', label: 'Location', type: 'text' },
      { key: 'systemType', label: 'System Type', type: 'text' },
      { key: 'systemCapacityKw', label: 'Capacity (e.g., 10 kW)', type: 'text' },
      { key: 'completionDate', label: 'Completion Month/Year', type: 'text' },
      { key: 'description', label: 'Project Description', type: 'textarea' },
      { key: 'images', label: 'Image URLs', type: 'tags' },
      { key: 'isPublished', label: 'Published on Website', type: 'checkbox' },
      { key: 'isPlaceholder', label: 'Mark as Pending Photo Verification', type: 'checkbox' },
    ],
  },
  testimonials: {
    endpoint: '/api/v1/admin/testimonials',
    title: 'Client Testimonials',
    subtitle: 'Approve and publish verified customer testimonials (only approved & published items show publicly)',
    columns: [
      { key: 'clientName', label: 'Client Name' },
      { key: 'roleOrLocality', label: 'Locality / Role' },
      { key: 'segment', label: 'Segment' },
      { key: 'isApproved', label: 'Approved' },
      { key: 'isPublished', label: 'Published' },
    ],
    fields: [
      { key: 'clientName', label: 'Client Name', type: 'text', required: true },
      { key: 'roleOrLocality', label: 'Locality / Role', type: 'text' },
      { key: 'segment', label: 'Segment', type: 'select', options: ['Residential', 'Commercial', 'Industrial', 'Agricultural', 'Institutional'] },
      { key: 'systemCapacity', label: 'Installed Capacity', type: 'text' },
      { key: 'quote', label: 'Customer Feedback Quote', type: 'textarea', required: true },
      { key: 'isApproved', label: 'Approved', type: 'checkbox' },
      { key: 'isPublished', label: 'Published', type: 'checkbox' },
    ],
  },
  gallery: {
    endpoint: '/api/v1/admin/gallery',
    title: 'Installation Gallery',
    subtitle: 'Upload project photographs and embed installation walkthrough videos',
    filterParam: { key: 'mediaType', label: 'Media Type', options: ['image', 'video'] },
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'mediaType', label: 'Type' },
      { key: 'category', label: 'Category' },
      { key: 'url', label: 'Asset URL' },
      { key: 'isPublished', label: 'Published' },
    ],
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'mediaType', label: 'Media Type', type: 'select', options: ['image', 'video'] },
      { key: 'category', label: 'Category', type: 'text' },
      { key: 'url', label: 'Image Upload or Video URL', type: 'image', required: true },
      { key: 'caption', label: 'Caption', type: 'textarea' },
      { key: 'isPublished', label: 'Published', type: 'checkbox' },
    ],
  },
  'media-awards': {
    endpoint: '/api/v1/admin/media-awards',
    title: 'Media Coverage & Verified Awards',
    subtitle: 'Manage press mentions, releases, and verified awards',
    filterParam: {
      key: 'entryType',
      label: 'Type',
      options: ['Media Article', 'News Coverage', 'Press Release', 'Award', 'Recognition'],
    },
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'entryType', label: 'Type' },
      { key: 'sourceOrIssuer', label: 'Source / Issuer' },
      { key: 'publishedDate', label: 'Date' },
      { key: 'isPublished', label: 'Published' },
    ],
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true },
      {
        key: 'entryType',
        label: 'Entry Type',
        type: 'select',
        options: ['Media Article', 'News Coverage', 'Press Release', 'Award', 'Recognition'],
      },
      { key: 'sourceOrIssuer', label: 'Source / Issuing Organization', type: 'text' },
      { key: 'publishedDate', label: 'Published Date', type: 'text' },
      { key: 'summary', label: 'Summary', type: 'textarea' },
      { key: 'linkUrl', label: 'Verification / Press Link', type: 'text' },
      { key: 'isVerified', label: 'Verified', type: 'checkbox' },
      { key: 'isPublished', label: 'Published', type: 'checkbox' },
    ],
  },
  faqs: {
    endpoint: '/api/v1/admin/faqs',
    title: 'FAQs Management',
    subtitle: 'Manage frequently asked questions and chatbot reference answers',
    columns: [
      { key: 'question', label: 'Question' },
      { key: 'category', label: 'Category' },
      { key: 'displayOrder', label: 'Order' },
      { key: 'isPublished', label: 'Published' },
    ],
    fields: [
      { key: 'question', label: 'Question', type: 'text', required: true },
      { key: 'answer', label: 'Answer', type: 'textarea', required: true },
      { key: 'category', label: 'Category', type: 'text' },
      { key: 'displayOrder', label: 'Display Order', type: 'number' },
      { key: 'isPublished', label: 'Published', type: 'checkbox' },
    ],
  },
  'help-articles': {
    endpoint: '/api/v1/admin/help-articles',
    title: 'Help Center Articles',
    subtitle: 'Create homeowner and commercial solar support guides',
    columns: [
      { key: 'title', label: 'Article Title' },
      { key: 'category', label: 'Category' },
      { key: 'isPublished', label: 'Published' },
    ],
    fields: [
      { key: 'title', label: 'Article Title', type: 'text', required: true },
      { key: 'slug', label: 'Slug', type: 'text', required: true },
      { key: 'category', label: 'Category', type: 'text' },
      { key: 'summary', label: 'Short Summary', type: 'textarea' },
      { key: 'content', label: 'Full Guide Content', type: 'textarea', required: true },
      { key: 'isPublished', label: 'Published', type: 'checkbox' },
    ],
  },
  careers: {
    endpoint: '/api/v1/admin/careers',
    title: 'Careers & Job Openings',
    subtitle: 'Create and close open engineering, sales, and installation positions',
    filterParam: { key: 'status', label: 'Status', options: ['open', 'closed'] },
    columns: [
      { key: 'title', label: 'Role Title' },
      { key: 'department', label: 'Department' },
      { key: 'location', label: 'Location' },
      { key: 'employmentType', label: 'Type' },
      { key: 'status', label: 'Status' },
    ],
    fields: [
      { key: 'title', label: 'Job Title', type: 'text', required: true },
      { key: 'slug', label: 'Slug', type: 'text', required: true },
      { key: 'department', label: 'Department', type: 'text' },
      { key: 'location', label: 'Location', type: 'text' },
      {
        key: 'employmentType',
        label: 'Employment Type',
        type: 'select',
        options: ['Full-Time', 'Part-Time', 'Contract', 'Internship'],
      },
      { key: 'experience', label: 'Experience Required', type: 'text' },
      { key: 'description', label: 'Job Description', type: 'textarea', required: true },
      { key: 'requirements', label: 'Key Requirements', type: 'tags' },
      { key: 'status', label: 'Opening Status', type: 'select', options: ['open', 'closed'] },
    ],
  },
  'job-applications': {
    endpoint: '/api/v1/admin/job-applications',
    title: 'Job Applications',
    subtitle: 'Review candidate submissions and download uploaded resumes',
    allowCreate: false,
    filterParam: {
      key: 'status',
      label: 'Status',
      options: ['Submitted', 'Shortlisted', 'Interviewing', 'Offered', 'Rejected'],
    },
    columns: [
      { key: 'applicantName', label: 'Applicant' },
      { key: 'jobTitle', label: 'Role Applied' },
      { key: 'phone', label: 'Phone' },
      { key: 'resumeUrl', label: 'Resume' },
      { key: 'status', label: 'Stage' },
    ],
    fields: [
      { key: 'applicantName', label: 'Applicant Name', type: 'text', required: true },
      { key: 'jobTitle', label: 'Role Applied', type: 'text' },
      { key: 'email', label: 'Email', type: 'text' },
      { key: 'phone', label: 'Phone', type: 'text' },
      { key: 'coverNote', label: 'Cover Note', type: 'textarea' },
      {
        key: 'status',
        label: 'Hiring Stage',
        type: 'select',
        options: ['Submitted', 'Shortlisted', 'Interviewing', 'Offered', 'Rejected'],
      },
    ],
  },
  'channel-partners': {
    endpoint: '/api/v1/admin/channel-partners',
    title: 'Channel Partner Applications',
    subtitle: 'Approve or review dealer, distributor, and EPC channel partner applications',
    filterParam: {
      key: 'status',
      label: 'Status',
      options: ['Pending', 'Under Review', 'Approved', 'Rejected'],
    },
    columns: [
      { key: 'businessName', label: 'Business Name' },
      { key: 'contactPerson', label: 'Contact Person' },
      { key: 'city', label: 'City' },
      { key: 'businessType', label: 'Business Type' },
      { key: 'status', label: 'Status' },
    ],
    fields: [
      { key: 'businessName', label: 'Business Name', type: 'text', required: true },
      { key: 'contactPerson', label: 'Contact Person', type: 'text', required: true },
      { key: 'phone', label: 'Phone', type: 'text' },
      { key: 'email', label: 'Email', type: 'text' },
      { key: 'city', label: 'City', type: 'text' },
      { key: 'businessType', label: 'Business Type', type: 'text' },
      { key: 'adminNotes', label: 'Evaluation Notes', type: 'textarea' },
      {
        key: 'status',
        label: 'Approval Status',
        type: 'select',
        options: ['Pending', 'Under Review', 'Approved', 'Rejected'],
      },
    ],
  },
  referrals: {
    endpoint: '/api/v1/admin/referrals',
    title: 'Referral Management',
    subtitle: 'Track referred leads from registration through conversion and reward approval',
    filterParam: {
      key: 'status',
      label: 'Status',
      options: ['Registered', 'Contacted', 'Qualified', 'Converted', 'Reward Approved', 'Closed'],
    },
    columns: [
      { key: 'referralId', label: 'Referral ID' },
      { key: 'referrerName', label: 'Referrer' },
      { key: 'friendName', label: 'Referred Contact' },
      { key: 'friendPhone', label: 'Referred Phone' },
      { key: 'status', label: 'Status' },
    ],
    fields: [
      { key: 'referralId', label: 'Referral ID', type: 'text', required: true },
      { key: 'referrerName', label: 'Referrer Name', type: 'text', required: true },
      { key: 'referrerPhone', label: 'Referrer Phone', type: 'text' },
      { key: 'friendName', label: 'Referred Contact', type: 'text', required: true },
      { key: 'friendPhone', label: 'Referred Phone', type: 'text' },
      { key: 'rewardNote', label: 'Reward Status Note', type: 'textarea' },
      {
        key: 'status',
        label: 'Pipeline Status',
        type: 'select',
        options: ['Registered', 'Contacted', 'Qualified', 'Converted', 'Reward Approved', 'Closed'],
      },
    ],
  },
  partners: {
    endpoint: '/api/v1/admin/partners',
    title: 'Verified Partners & Alliances',
    subtitle: 'Add verified Technology, Manufacturing, Financial, Service, or Strategic partners',
    filterParam: {
      key: 'category',
      label: 'Category',
      options: ['Technology', 'Manufacturing', 'Product', 'Financial', 'Service', 'Strategic'],
    },
    columns: [
      { key: 'name', label: 'Partner Name' },
      { key: 'category', label: 'Category' },
      { key: 'isVerified', label: 'Verified' },
      { key: 'isPublished', label: 'Published' },
    ],
    fields: [
      { key: 'name', label: 'Partner Organization Name', type: 'text', required: true },
      {
        key: 'category',
        label: 'Category',
        type: 'select',
        options: ['Technology', 'Manufacturing', 'Product', 'Financial', 'Service', 'Strategic'],
      },
      { key: 'logoUrl', label: 'Logo Image', type: 'image' },
      { key: 'websiteUrl', label: 'Website URL', type: 'text' },
      { key: 'description', label: 'Partnership Scope', type: 'textarea' },
      { key: 'isVerified', label: 'Verified Partner', type: 'checkbox' },
      { key: 'isPublished', label: 'Published', type: 'checkbox' },
    ],
  },
  newsletter: {
    endpoint: '/api/v1/admin/newsletter',
    title: 'Newsletter Subscribers',
    subtitle: 'Manage email subscribers opted in from the website footer',
    filterParam: { key: 'status', label: 'Status', options: ['Subscribed', 'Unsubscribed'] },
    columns: [
      { key: 'email', label: 'Email Address' },
      { key: 'source', label: 'Source' },
      { key: 'status', label: 'Status' },
    ],
    fields: [
      { key: 'email', label: 'Email Address', type: 'text', required: true },
      { key: 'status', label: 'Subscription Status', type: 'select', options: ['Subscribed', 'Unsubscribed'] },
    ],
  },
  'admin-users': {
    endpoint: '/api/v1/admin/users',
    title: 'Admin Users & Role Access',
    subtitle: 'Super Admins can create and manage Admin or Editor accounts',
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'email', label: 'Email' },
      { key: 'role', label: 'Role' },
      { key: 'isActive', label: 'Active' },
    ],
    fields: [
      { key: 'name', label: 'Full Name', type: 'text', required: true },
      { key: 'email', label: 'Email Address', type: 'text', required: true },
      { key: 'password', label: 'Initial Password (min 8 chars)', type: 'password', required: true },
      { key: 'role', label: 'Role', type: 'select', options: ['admin', 'editor', 'super_admin'] },
      { key: 'isActive', label: 'Active Account', type: 'checkbox' },
    ],
  },
};

export function AdminPortalPage() {
  const { isAuthenticated } = useAdminAuth();
  const [section, setSection] = useState<AdminSectionId>('dashboard');

  if (!isAuthenticated) {
    return <AdminLoginPage />;
  }

  const renderSection = () => {
    if (section === 'dashboard') {
      return <AdminOverviewView onNavigate={setSection} />;
    }
    if (section === 'leads') {
      return <AdminLeadsView />;
    }
    if (section === 'website-settings') {
      return <AdminSettingsView mode="website" />;
    }
    if (section === 'calculator-settings') {
      return <AdminSettingsView mode="calculator" />;
    }
    if (section === 'social-settings') {
      return <AdminSettingsView mode="social" />;
    }
    if (section === 'contact-settings') {
      return <AdminSettingsView mode="contact" />;
    }
    if (section === 'seo-management') {
      return (
        <div className="space-y-8">
          <AdminSettingsView mode="seo" />
          <AdminResourceManager config={RESOURCE_CONFIGS.pages!} />
        </div>
      );
    }

    const resourceConfig = RESOURCE_CONFIGS[section];
    if (resourceConfig) {
      return <AdminResourceManager config={resourceConfig} />;
    }

    return <AdminOverviewView onNavigate={setSection} />;
  };

  return (
    <>
      <SeoMeta
        title="Admin Console"
        description="Satya Solar Solution internal CRM, CMS, and settings portal."
        noIndex
      />
      <AdminLayout activeSection={section} onSelectSection={setSection}>
        {renderSection()}
      </AdminLayout>
    </>
  );
}
