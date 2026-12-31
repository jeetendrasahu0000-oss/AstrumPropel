import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

/**
 * Modular APITxT integration adapter (https://apitxt.com).
 *
 * Per project requirements, this service NEVER invents endpoints or hardcodes
 * credentials. It remains safely disabled until the project owner configures:
 *   - APITXT_ENABLED=true
 *   - APITXT_BASE_URL (default: https://apitxt.com)
 *   - APITXT_API_KEY
 * and explicitly enables specific approved endpoints documented in the APITxT
 * developer portal (e.g., WhatsApp Business, SMS, OTP, Voice, or KYC APIs).
 */
@Injectable()
export class ApiTxtService {
  private readonly logger = new Logger(ApiTxtService.name);

  constructor(private readonly config: ConfigService) {}

  isConfigured(): boolean {
    const enabled = this.config.get<string>('APITXT_ENABLED') === 'true';
    const apiKey =
      this.config.get<string>('APITXT_AUTH_KEY') ||
      this.config.get<string>('APITXT_API_KEY');
    return Boolean(enabled && apiKey && apiKey.trim().length > 0);
  }

  getStatus() {
    return {
      provider: 'APITxT',
      documentationUrl: 'https://apitxt.com',
      enabled: this.config.get<string>('APITXT_ENABLED') === 'true',
      configured: this.isConfigured(),
      baseUrl: this.config.get<string>('APITXT_BASE_URL') || 'https://apitxt.com',
      message: this.isConfigured()
        ? 'APITxT credentials detected. Ready for owner-approved endpoint mapping.'
        : 'APITxT integration is modular and awaiting API key and endpoint approval in environment variables.',
    };
  }

  async sendConfiguredRequest(
    path: string,
    payload: Record<string, unknown>,
  ): Promise<{ sent: boolean; reason?: string; response?: unknown }> {
    if (!this.isConfigured()) {
      return {
        sent: false,
        reason: 'APITxT is not enabled or APITXT_API_KEY is missing.',
      };
    }

    const baseUrl = (this.config.get<string>('APITXT_BASE_URL') || 'https://apitxt.com').replace(
      /\/+$/,
      '',
    );
    const apiKey =
      this.config.get<string>('APITXT_AUTH_KEY') ||
      this.config.get<string>('APITXT_API_KEY') ||
      '';
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;

    try {
      const response = await fetch(`${baseUrl}${normalizedPath}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        this.logger.warn(`APITxT request to ${normalizedPath} returned ${response.status}`);
        return { sent: false, reason: `HTTP ${response.status}`, response: data };
      }

      return { sent: true, response: data };
    } catch (error) {
      this.logger.error(
        `APITxT request error: ${error instanceof Error ? error.message : String(error)}`,
      );
      return { sent: false, reason: 'Network error communicating with APITxT.' };
    }
  }
}
