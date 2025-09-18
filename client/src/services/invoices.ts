import { apiService } from './api';
import type { Invoice, InvoicesResponse } from '../types';

export const invoicesApi = apiService.injectEndpoints({
  endpoints: (builder) => ({
    getInvoices: builder.query<Invoice[], void>({
      query: () => '/invoices',
      transformResponse: (response: InvoicesResponse) => response.data,
      providesTags: ['Invoices'],
    }),
    getInvoiceById: builder.query<Invoice, string>({
      query: (id) => `/invoices/${id}`,
      providesTags: (result, error, id) => [{ type: 'Invoices', id }],
    }),
  }),
});

export const { useGetInvoicesQuery, useGetInvoiceByIdQuery } = invoicesApi;