import { apiService } from './api';
import type { LoginRequest, AuthResponse } from '../types';

export const authApi = apiService.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
  }),
  overrideExisting: false, 
});

export const { useLoginMutation } = authApi;