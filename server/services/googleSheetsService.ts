import { serverEnv } from '../config/env.ts';

const ALLOWED_SCRIPT_HOSTS = new Set([
  'script.google.com',
  'script.googleusercontent.com',
]);

export function isValidGoogleAppsScriptUrl(rawUrl: string): boolean {
  if (!rawUrl) return false;
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' && ALLOWED_SCRIPT_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

export function isGoogleSheetsWebhookConfigured(): boolean {
  return isValidGoogleAppsScriptUrl(serverEnv.googleSheetsWebhookUrl);
}

export async function pushRecordToGoogleSheets(
  sheetName: string,
  record: Record<string, unknown>,
): Promise<boolean> {
  if (!isGoogleSheetsWebhookConfigured()) return false;

  try {
    const response = await fetch(serverEnv.googleSheetsWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sheetName,
        secret: serverEnv.googleSheetsSyncKey || '',
        record: {
          ...record,
          createdAt: record.createdAt || new Date().toISOString(),
        },
      }),
      redirect: 'follow',
      signal: AbortSignal.timeout(5000),
    });

    return response.ok;
  } catch (err) {
    console.error('[Google Sheets Push Error]', err instanceof Error ? err.message : 'Unknown error');
    return false;
  }
}
