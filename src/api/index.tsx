import axios, {
  AxiosRequestConfig,
  AxiosError,
  InternalAxiosRequestConfig,
} from 'axios';
import Cookies from 'js-cookie';
import { toast } from 'react-toastify';

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}
const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_API_URL,
  headers: {
    accept: 'application/json',
    'Content-Type': 'application/json',
  },
  withCredentials: true,
  paramsSerializer: {
    indexes: null,
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const noAuthRequired = [
      'login',
      // HASH_CHECK_PATH,
      // RESEND_TOKEN,
      // PATH_FORGOT,
      // PATH_RESET,
      'website/1/0',
      'register',
    ];

    if (noAuthRequired.some((path) => config.url?.includes(path))) {
      return config;
    }

    let accessToken = Cookies.get('accessToken') || '';
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const accessTokenFromPortal = urlParams.get('accessToken');
      if (accessTokenFromPortal) {
        accessToken = accessTokenFromPortal;
        Cookies.set('accessToken', accessTokenFromPortal);
      }
    }
    if (!accessToken) {
      toast.error('Session expired or not authenticated. Please log in.');
      handleLogout();
      return Promise.reject(new Error('Access token is missing'));
    }
    if (accessToken) {
      config.headers['Authorization'] = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as CustomAxiosRequestConfig;
    if (!originalRequest) return Promise.reject(error);

    const refreshToken = Cookies.get('refreshToken');
    const isUnauthorized = error.response?.status === 401;

    if (isUnauthorized && refreshToken && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const res = await axios.get('/auth/refresh', {
          baseURL: process.env.NEXT_PUBLIC_BASE_API_URL,
          headers: { Authorization: `Bearer ${refreshToken}` },
        });

        const newAccessToken = res.data.accessToken;
        if (!newAccessToken) throw new Error('New access token is missing.');

        Cookies.set('accessToken', newAccessToken, {
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'Strict',
        });

        axiosInstance.defaults.headers['Authorization'] =
          `Bearer ${newAccessToken}`;
        originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;

        return axiosInstance(originalRequest);
      } catch {
        toast.error('Session expired. Please log in again.');
        handleLogout();
      }
    }

    return Promise.reject(error);
  },
);

function handleLogout() {
  Object.keys(Cookies.get()).forEach((cookieName) => {
    Cookies.remove(cookieName, { path: '/' });
  });
  window.location.href = '/login';
}

export const API = {
  async get<DataType>(url: string, params?: Record<string, unknown>) {
    const res = await axiosInstance.get<DataType>(url, { params });
    return res.data;
  },

  async post<DataType>(
    url: string,
    body?: object,
    config?: AxiosRequestConfig,
  ) {
    const res = await axiosInstance.post<DataType>(url, body, config);
    return res.data;
  },

  async patch<DataType>(
    url: string,
    body?: object,
    config?: AxiosRequestConfig,
  ) {
    const res = await axiosInstance.patch<DataType>(url, body, config);
    return res.data;
  },

  async put<DataType>(url: string, body?: object, config?: AxiosRequestConfig) {
    const res = await axiosInstance.put<DataType>(url, body, config);
    return res.data;
  },

  async delete<DataType>(url: string, config?: AxiosRequestConfig) {
    const res = await axiosInstance.delete<DataType>(url, config);
    return res.data;
  },
};
