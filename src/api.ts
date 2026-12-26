export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, { headers: { 'Content-Type': 'application/json' }, ...init });
  const body = await res.json().catch(() => null);
  if (!res.ok || !body || body.error) {
    throw new Error(body?.error?.message || `Request failed (${res.status}). Check your connection and try again.`);
  }
  return body.data as T;
}
export const get = <T,>(path: string) => api<T>(path);
export const post = <T,>(path: string, data: unknown) => api<T>(path, { method: 'POST', body: JSON.stringify(data) });
export const put = <T,>(path: string, data: unknown) => api<T>(path, { method: 'PUT', body: JSON.stringify(data) });

export interface Opportunity {
  id: string; title: string; funder: string; type: string; country: string;
  deadline_utc: string; funder_timezone: string; deadline_dhaka: string; deadline_funder: string;
  hours_remaining: number; urgent: boolean; freeze_date_utc: string; freeze_date_dhaka: string;
  ceiling: number; currency: string; portal_url: string; state: string; summary: string;
  indirect_cap_percent: number; match_min_percent: number;
}
export interface Requirement { id: string; opportunity_id: string; text: string; kind: string; source_section: string; owner: string; status: string; due_date: string; rule_id: string; }
export const money = (n: number, currency = 'USD') => `${currency} ${Math.round(n).toLocaleString('en-US')}`;
