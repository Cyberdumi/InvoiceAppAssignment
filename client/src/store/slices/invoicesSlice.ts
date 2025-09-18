import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Invoice, InvoicesResponse } from '../../types';

interface InvoicesState {
  invoices: Invoice[];
  selectedInvoice: Invoice | null;
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

const initialState: InvoicesState = {
  invoices: [],
  selectedInvoice: null,
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
};

const invoicesSlice = createSlice({
  name: 'invoices',
  initialState,
  reducers: {
    fetchInvoicesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchInvoicesSuccess: (state, action: PayloadAction<InvoicesResponse>) => {
      state.loading = false;
      state.invoices = action.payload.data;
      state.pagination = action.payload.meta;
      state.error = null;
    },
    fetchInvoicesFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    setSelectedInvoice: (state, action: PayloadAction<Invoice>) => {
      state.selectedInvoice = action.payload;
    },
    clearSelectedInvoice: (state) => {
      state.selectedInvoice = null;
    },
  },
});

export const {
  fetchInvoicesStart,
  fetchInvoicesSuccess,
  fetchInvoicesFailure,
  setSelectedInvoice,
  clearSelectedInvoice,
} = invoicesSlice.actions;

export default invoicesSlice.reducer;