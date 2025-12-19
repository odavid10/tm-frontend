/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios";
import { Environment } from "../environment/environment";

export type HttpRequestConfig = AxiosRequestConfig;

const instance: AxiosInstance = axios.create({
  baseURL: Environment.API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const httpClient = {
  get: <T>(url: string, config?: HttpRequestConfig) =>
    instance.get<T>(url, config),
  post: <T>(url: string, data?: any, config?: HttpRequestConfig) =>
    instance.post<T>(url, data, config),
  put: <T>(url: string, data?: any, config?: HttpRequestConfig) =>
    instance.put<T>(url, data, config),
  delete: <T>(url: string, config?: HttpRequestConfig) =>
    instance.delete<T>(url, config),
};
