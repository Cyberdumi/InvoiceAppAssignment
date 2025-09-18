import React, { useState } from 'react';
import { Box,CircularProgress,Typography,Alert,} from '@mui/material';
import { useGetInvoicesQuery } from '../services/invoices';
import InvoiceList from '../components/invoices/InvoiceList';
import InvoiceModal from '../components/invoices/InvoiceModal';

export default function InvoicesPage() {
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<number | null>(null);

  const { data: invoices, isLoading, isError, error } = useGetInvoicesQuery();

  const handleRowClick = (id: number) => {
    setSelectedInvoiceId(id);
  };

  const handleCloseModal = () => {
    setSelectedInvoiceId(null);
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
          <CircularProgress />
        </Box>
      );
    }

    if (isError) {
      // @ts-ignore
      const errorMessage = error?.data?.message || 'An unexpected error occurred.';
      return <Alert severity="error">Failed to load invoices: {errorMessage}</Alert>;
    }

    if (invoices) {
      return <InvoiceList invoices={invoices} onRowClick={handleRowClick} />;
    }

    return null;
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
        Invoices
      </Typography>
      
      {renderContent()}

      {selectedInvoiceId && (
        <InvoiceModal id={selectedInvoiceId} onClose={handleCloseModal} />
      )}
    </Box>
  );
}