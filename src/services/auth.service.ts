import { httpClient } from "../api";
import type { AuthResponse, LoginCredentials, User } from "../models";

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await httpClient.post<AuthResponse>(
      "/auth/login",
      credentials
    );
    return data;
  },

  register: async (
    userData: Partial<User> & { password: string }
  ): Promise<AuthResponse> => {
    const { data } = await httpClient.post<AuthResponse>(
      "/auth/register",
      userData
    );
    return data;
  },

  //   TODO: por si acaso
  getCurrentUser: async (): Promise<User> => {
    const { data } = await httpClient.get<User>("/auth/profile");
    return data;
  },
};
