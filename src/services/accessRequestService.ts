import type { ProductId } from '../data/products';

export interface AccessRequest {
  name: string;
  email: string;
  company: string;
  product: string;
  selectedApps?: ProductId[];
  message: string;
  locale?: 'es' | 'en';
}

const DEFAULT_ACCESS_API_URL = 'https://anclora-identity.anclora.com/api/secureflow/access-requests';

export async function submitAccessRequest(
  request: AccessRequest,
): Promise<{ persisted: true; id?: string }> {
  const endpoint =
    (import.meta.env.VITE_SECUREFLOW_ACCESS_API_URL as string | undefined)?.trim() || DEFAULT_ACCESS_API_URL;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: request.name.trim(),
      email: request.email.trim(),
      company: request.company.trim() || undefined,
      plan: request.product,
      selectedApps: request.selectedApps,
      message: request.message.trim() || undefined,
      locale: request.locale ?? 'es',
    }),
  });
  if (!res.ok) {
    throw new Error(`request_failed_${res.status}`);
  }
  const payload = (await res.json().catch(() => ({}))) as { id?: string };
  return { persisted: true, ...(payload.id ? { id: payload.id } : {}) };
}
