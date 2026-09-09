const API_BASE_URL = import.meta.env.DEV
  ? 'http://localhost:5000/api'
  : import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const API_ORIGIN = new URL(API_BASE_URL).origin;

export function normalizeAssetUrl(assetUrl?: string) {
  if (!assetUrl) return '';

  try {
    const url = new URL(assetUrl, window.location.origin);
    const isLocalHost = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
    const isUploadPath = url.pathname.startsWith('/uploads/');

    if (isUploadPath) {
      return `${API_ORIGIN}${url.pathname}${url.search}`;
    }

    if (isLocalHost && import.meta.env.PROD) {
      return `${API_ORIGIN}${url.pathname}${url.search}`;
    }

    if (url.protocol === 'http:' && window.location.protocol === 'https:') {
      url.protocol = 'https:';
    }

    return url.toString();
  } catch {
    return assetUrl;
  }
}

export const TOKEN_KEY = 'vortex_auth_token';

type RequestOptions = RequestInit & {
  token?: string | null;
  json?: unknown;
};

export function getStoredToken() {
  return (
    localStorage.getItem(TOKEN_KEY) ||
    sessionStorage.getItem(TOKEN_KEY) ||
    ''
  );
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { token = getStoredToken(), headers, json, body, ...requestOptions } = options;
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...requestOptions,
    body: json !== undefined ? JSON.stringify(json) : body,
    headers: {
      ...(json !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });

  if (isFormData) {
    // Content-Type is set automatically with the multipart boundary.
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || 'Request failed. Please try again.');
  }

  return data as T;
}

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  notifications?: boolean;
};

export type AuthResponse = {
  token: string;
  user: AuthUser;
  admin?: AuthUser;
};

export function loginRequest(payload: { email: string; password: string }) {
  return apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    json: payload,
    token: null,
  });
}

export function signupRequest(payload: { name: string; email: string; password: string }) {
  return apiRequest<AuthResponse>('/auth/signup', {
    method: 'POST',
    json: payload,
    token: null,
  });
}

export function getMe(token?: string) {
  return apiRequest<{ user: AuthUser }>('/auth/me', { token });
}

export function updateMe(payload: {
  name?: string;
  email?: string;
  notifications?: boolean;
  currentPassword?: string;
  newPassword?: string;
}) {
  return apiRequest<{ user: AuthUser }>('/auth/me', {
    method: 'PATCH',
    json: payload,
  });
}

export type AdminDashboard = {
  stats: {
    users: number;
    projects: number;
    careers: number;
    services?: number;
    messages: number;
    unreadMessages: number;
  };
  recentProjects: AdminProject[];
  recentMessages: AdminMessage[];
  activities: {
    user: string;
    action: string;
    time: string;
    avatar: string;
  }[];
};

export type AdminProject = {
  id: string;
  name: string;
  client: string;
  status: 'Completed' | 'In Progress' | 'Review' | 'On Hold';
  progress: number;
  image?: string;
  video?: string;
  description: string;
  details: string;
  projectLink?: string;
  githubLink?: string;
  technologies: string;
  startDate?: string;
  endDate?: string;
  featured: boolean;
};

export type AdminCareer = {
  id: string;
  title: string;
  description: string;
  salary: string;
  requirement: string;
  qualification: string;
  status: 'Open' | 'Closed' | 'Draft';
  featured: boolean;
  createdAt: string;
  updatedAt: string;
};

export type AdminService = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  pricingType?: 'Fixed' | 'Hourly' | 'Custom';
  features: string;
  deliverables: string;
  status: 'Active' | 'Inactive' | 'Draft';
  featured: boolean;
  createdAt: string;
  updatedAt: string;
};

export type AdminMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  unread: boolean;
  time?: string;
  createdAt?: string;
};

export const adminApi = {
  dashboard: () => apiRequest<AdminDashboard>('/admin/dashboard'),
  projects: async () => {
    const projects = await apiRequest<AdminProject[]>('/admin/projects', { token: null });
    return projects.map((project) => ({
      ...project,
      image: normalizeAssetUrl(project.image),
      video: normalizeAssetUrl(project.video),
    }));
  },
  saveProject: (id: string | null, formData: FormData) =>
    apiRequest<AdminProject>(id ? `/admin/projects/${id}` : '/admin/projects', {
      method: id ? 'PUT' : 'POST',
      body: formData,
    }),
  deleteProject: (id: string) =>
    apiRequest<{ message: string }>(`/admin/projects/${id}`, { method: 'DELETE' }),
  careers: () => apiRequest<AdminCareer[]>('/admin/careers', { token: null }),
  createCareer: (payload: Omit<AdminCareer, 'id' | 'createdAt' | 'updatedAt'>) =>
    apiRequest<AdminCareer>('/admin/careers', { method: 'POST', json: payload }),
  updateCareer: (id: string, payload: Partial<AdminCareer>) =>
    apiRequest<AdminCareer>(`/admin/careers/${id}`, { method: 'PUT', json: payload }),
  deleteCareer: (id: string) =>
    apiRequest<{ message: string }>(`/admin/careers/${id}`, { method: 'DELETE' }),
  
  services: () => apiRequest<AdminService[]>('/admin/services', { token: null }),
  createService: (payload: Omit<AdminService, 'id' | 'createdAt' | 'updatedAt'>) =>
    apiRequest<AdminService>('/admin/services', { method: 'POST', json: payload }),
  updateService: (id: string, payload: Partial<AdminService>) =>
    apiRequest<AdminService>(`/admin/services/${id}`, { method: 'PUT', json: payload }),
  deleteService: (id: string) =>
    apiRequest<{ message: string }>(`/admin/services/${id}`, { method: 'DELETE' }),

  messages: () => apiRequest<AdminMessage[]>('/admin/messages'),
  updateMessage: (id: string, payload: { unread: boolean }) =>
    apiRequest<AdminMessage>(`/admin/messages/${id}`, { method: 'PATCH', json: payload }),
  deleteMessage: (id: string) =>
    apiRequest<{ message: string }>(`/admin/messages/${id}`, { method: 'DELETE' }),
};