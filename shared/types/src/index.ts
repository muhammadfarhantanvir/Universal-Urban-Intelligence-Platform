// Shared TypeScript interfaces and types

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user' | 'viewer';
}

export interface SpatialData {
  id: string;
  type: string;
  coordinates: [number, number];
  metadata: Record<string, unknown>;
}

export interface QueryResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}
