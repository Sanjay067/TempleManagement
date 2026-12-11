const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5002/api/v1/admin';
const CLIENT_SERVER_ORIGIN =
  import.meta.env.VITE_CLIENT_SERVER_ORIGIN || 'http://localhost:5001';
const ADMIN_SERVER_ORIGIN = API_BASE_URL.replace(/\/api\/v1\/admin\/?$/, '');

const STORAGE_KEYS = {
  ADMIN: 'temple_admin_user',
  TOKEN: 'temple_admin_token'
};

function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
  localStorage.removeItem(STORAGE_KEYS.ADMIN);
}

async function request(path, options = {}) {
  const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
  const isFormData = options.body instanceof FormData;
  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (response.status === 401) {
    clearSession();
    if (window.location.pathname !== '/login') {
      window.location.href = '/login';
    }
    const errMsg = payload?.error?.message || payload?.message || 'Unauthorized admin session.';
    throw new Error(errMsg);
  }

  if (!response.ok || (payload && payload.success === false)) {
    const errMsg =
      payload?.error?.message ||
      payload?.message ||
      `Request failed with status ${response.status}`;
    throw new Error(errMsg);
  }

  return payload;
}

function normalizeProofUrl(url) {
  if (!url) return url;
  if (url.startsWith('/uploads/events/')) {
    return `${ADMIN_SERVER_ORIGIN}${url}`;
  }
  if (url.startsWith('/uploads/')) {
    return `${CLIENT_SERVER_ORIGIN}${url}`;
  }
  return url;
}

export const api = {
  // Auth
  login: async (email, password) => {
    const res = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });

    const token = res?.data?.token;
    const admin = res?.data?.admin;
    if (!token || !admin) {
      throw new Error('Malformed login response from admin server.');
    }

    localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    localStorage.setItem(STORAGE_KEYS.ADMIN, JSON.stringify(admin));

    return {
      success: true,
      data: {
        user: admin,
        token
      }
    };
  },

  verifySession: async () => {
    const res = await request('/auth/me');
    if (res?.data) {
      localStorage.setItem(STORAGE_KEYS.ADMIN, JSON.stringify(res.data));
    }
    return res;
  },

  forgotPassword: async (email) => {
    return request('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email })
    });
  },

  resetPassword: async (token, newPassword) => {
    return request('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, newPassword })
    });
  },

  logout: async () => {
    clearSession();
    return { success: true };
  },

  getAdminUser: () => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (!token) return null;
    try {
      const val = localStorage.getItem(STORAGE_KEYS.ADMIN);
      return val ? JSON.parse(val) : null;
    } catch {
      return null;
    }
  },

  // Dashboard Overview Stats (SRS 9.1)
  getDashboardStats: async () => {
    return request('/dashboard/stats');
  },

  // Events (SRS 9.2, 3.1-3.4)
  getEvents: async () => {
    const res = await request('/events');
    if (Array.isArray(res?.data)) {
      res.data = res.data.map((evt) => ({
        ...evt,
        images: Array.isArray(evt.images) ? evt.images.map(normalizeProofUrl) : []
      }));
    }
    return res;
  },

  uploadEventImages: async (files) => {
    const formData = new FormData();
    Array.from(files).forEach((file) => {
      formData.append('images', file);
    });
    const res = await request('/events/upload', {
      method: 'POST',
      body: formData
    });
    const urls = (res?.data?.urls || []).map(normalizeProofUrl);
    return { ...res, data: { urls } };
  },

  createEvent: async (eventData) => {
    return request('/events', {
      method: 'POST',
      body: JSON.stringify(eventData)
    });
  },

  updateEvent: async (id, updateData) => {
    return request(`/events/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(updateData)
    });
  },

  cancelEvent: async (id) => {
    return request(`/events/${encodeURIComponent(id)}/cancel`, {
      method: 'PATCH'
    });
  },

  // Contributions & Payment Verification (SRS 9.3, 6.3, 6.4, 6.6, 7)
  getContributions: async (filter = {}) => {
    const params = new URLSearchParams();
    if (filter.status && filter.status !== 'ALL') params.set('status', filter.status);
    if (filter.eventId && filter.eventId !== 'ALL') params.set('eventId', filter.eventId);
    const qs = params.toString();
    const res = await request(`/contributions${qs ? `?${qs}` : ''}`);
    if (Array.isArray(res?.data)) {
      res.data = res.data.map((item) => ({
        ...item,
        paymentProofUrl: normalizeProofUrl(item.paymentProofUrl)
      }));
    }
    return res;
  },

  verifyContribution: async (id, action, rejectionReason = '') => {
    return request(`/contributions/${encodeURIComponent(id)}/verify`, {
      method: 'PATCH',
      body: JSON.stringify({ action, rejectionReason })
    });
  },

  flagFraud: async (id, reason) => {
    return request(`/contributions/${encodeURIComponent(id)}/flag-fraud`, {
      method: 'POST',
      body: JSON.stringify({ reason })
    });
  },

  recordOfflineContribution: async (offlineData) => {
    return request('/contributions/offline', {
      method: 'POST',
      body: JSON.stringify(offlineData)
    });
  },

  // Reports (SRS 9.4)
  getCollectionReports: async () => {
    return request('/contributions/reports');
  },

  // Member Management & Fraud Oversight (SRS 9.5, 7)
  getMembers: async () => {
    return request('/members');
  },

  getMemberFraudHistory: async (memberId) => {
    return request(`/members/${encodeURIComponent(memberId)}/fraud-history`);
  },

  updateRedBorder: async (memberId, hasRedBorder) => {
    return request(`/members/${encodeURIComponent(memberId)}/red-border`, {
      method: 'PATCH',
      body: JSON.stringify({ hasRedBorder: Boolean(hasRedBorder) })
    });
  },

  // Darshan Settings (SRS 9.6, 5.3)
  getDarshanSettings: async () => {
    return request('/darshan-settings');
  },

  updateDarshanSettings: async (settingsData) => {
    return request('/darshan-settings', {
      method: 'PUT',
      body: JSON.stringify(settingsData)
    });
  },

  // Notifications (SRS 8.1 - 8.4)
  getNotifications: async () => {
    return request('/notifications');
  },

  createNotification: async (notifData) => {
    return request('/notifications', {
      method: 'POST',
      body: JSON.stringify(notifData)
    });
  },

  updateNotification: async (id, notifData) => {
    return request(`/notifications/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(notifData)
    });
  },

  deleteNotification: async (id) => {
    return request(`/notifications/${encodeURIComponent(id)}`, {
      method: 'DELETE'
    });
  }
};
