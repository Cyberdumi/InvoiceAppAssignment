import { useAppSelector } from './redux';

export const useInvoices = () => {
  const { invoices, selectedInvoice, loading, error, pagination } = useAppSelector(
    (state) => state.invoices
  );

  return {
    invoices,
    selectedInvoice,
    loading,
    error,
    pagination,
  };
};