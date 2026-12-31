'use client';

export interface DemoRequest {
  id: string;
  type: string;
  purpose: string;
  date: string;
  time: string;
  destination: string;
  partnerName: string;
  partnerFirstName: string;
  partnerRating: number;
  status: 'Confirmed' | 'Accepted' | 'Declined';
  createdAt: string;
}

const STORAGE_KEY = 'oneclick_demo_request';

export function saveRequest(request: DemoRequest): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(request));
}

export function getRequest(): DemoRequest | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as DemoRequest;
  } catch {
    return null;
  }
}

export function updateRequestStatus(status: DemoRequest['status']): void {
  if (typeof window === 'undefined') return;
  const req = getRequest();
  if (!req) return;
  req.status = status;
  saveRequest(req);
}

export function clearRequest(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}
