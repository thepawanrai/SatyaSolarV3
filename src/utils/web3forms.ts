export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
export const WEB3FORMS_ACCESS_KEY = 'd42d6570-89c7-482b-a288-a99c7c9f4fe7';

export interface Web3FormsPayload {
  name: string;
  email?: string;
  phone?: string;
  subject: string;
  message: string;
  [key: string]: string | number | boolean | undefined;
}

export function isValidTenDigitPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export async function submitToWeb3Forms(payload: Web3FormsPayload): Promise<{
  ok: boolean;
  message: string;
}> {
  const body: Record<string, string | number | boolean> = {
    access_key: WEB3FORMS_ACCESS_KEY,
    from_name: 'Satya Solar Solution Website',
    subject: payload.subject,
    name: payload.name.trim(),
    message: payload.message.trim(),
  };

  for (const [key, value] of Object.entries(payload)) {
    if (key === 'subject' || key === 'name' || key === 'message') continue;
    if (value === undefined || value === null) continue;
    const trimmed = String(value).trim();
    if (!trimmed) continue;
    body[key] = value;
  }

  try {
    const res = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = (await res.json()) as { success?: boolean; message?: string };
    return {
      ok: Boolean(res.ok && data.success),
      message:
        data.message ||
        (res.ok && data.success
          ? 'Your submission has been received. Our team will contact you shortly.'
          : 'Unable to submit right now. Please try again.'),
    };
  } catch {
    return {
      ok: false,
      message: 'Network error while submitting form. Please call +91 9889285285.',
    };
  }
}
