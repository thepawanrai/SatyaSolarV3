import { Router } from 'express';
import type { Request, Response } from 'express';

const router = Router();

interface InquiryPayload {
  fullName?: string;
  phone?: string;
  email?: string;
  city?: string;
  segment?: string;
  message?: string;
}

/**
 * PART 1 Structural Inquiry Endpoint
 * Validates incoming consultation requests cleanly.
 * Full database persistence and notification dispatch will be connected in PART 2.
 */
router.post('/inquiries', (req: Request, res: Response) => {
  const body = (req.body || {}) as InquiryPayload;
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';

  if (!fullName || fullName.length < 2) {
    res.status(400).json({
      ok: false,
      message: 'Please provide your full name.',
    });
    return;
  }

  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10) {
    res.status(400).json({
      ok: false,
      message: 'Please provide a valid 10-digit phone number.',
    });
    return;
  }

  res.status(202).json({
    ok: true,
    phase: 'part-1-structural',
    message:
      'Consultation request received for review. For immediate assistance in Lucknow, call or WhatsApp +91 9889285285.',
    receivedAt: new Date().toISOString(),
  });
});

export default router;
