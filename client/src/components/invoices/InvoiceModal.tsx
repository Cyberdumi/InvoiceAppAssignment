import React from 'react';
import { useGetInvoiceByIdQuery } from '../../services/invoices';
import {Modal,Box,Typography,CircularProgress,Alert,Paper,Chip,IconButton} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

interface InvoiceModalProps {
  id: number; 
  onClose: () => void;
}

const modalStyle = {
  position: 'absolute' as 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: '90%', sm: 600 },
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
};

const getStatusChip = (paid: boolean) => {
  if (paid) {
    return <Chip label="Paid" color="success" />;
  }
  return <Chip label="Pending" color="warning" />;
};

const DetailItem: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <Box sx={{ width: '100%', mb: 2 }}>
    <Typography variant="subtitle2" color="text.secondary">{label}</Typography>
    {children}
  </Box>
);

const InvoiceModal: React.FC<InvoiceModalProps> = ({ id, onClose }) => {
  const { data: invoice, isLoading, isError, error } = useGetInvoiceByIdQuery(id.toString());

  const renderContent = () => {
    if (isLoading) {
      return (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
          <CircularProgress />
        </Box>
      );
    }

    if (isError) {
      // @ts-ignore
      const errorMessage = error?.data?.message || 'Failed to load invoice details.';
      return <Alert severity="error">{errorMessage}</Alert>;
    }
    if (!invoice) {
      return <Alert severity="warning">No invoice details found.</Alert>;
    }
    return (
      <Box sx={{ mt: 2 }}>
        <DetailItem label="Vendor Name">
          <Typography variant="body1">{invoice.vendorName}</Typography>
        </DetailItem>
        <DetailItem label="Description">
          <Typography variant="body1">{invoice.description}</Typography>
        </DetailItem>
        <DetailItem label="Amount">
          <Typography variant="h6" fontWeight="bold">${invoice.amount.toFixed(2)}</Typography>
        </DetailItem>
        <DetailItem label="Status">
          {getStatusChip(invoice.paid)}
        </DetailItem>
        <DetailItem label="Due Date">
          <Typography variant="body1">{new Date(invoice.dueDate).toLocaleDateString()}</Typography>
        </DetailItem>
        <DetailItem label="Issue Date">
          <Typography variant="body1">{new Date(invoice.createdAt).toLocaleDateString()}</Typography>
        </DetailItem>
      </Box>
    );
  };

  return (
    <Modal
      open={true}
      onClose={onClose}
      aria-labelledby="invoice-details-modal-title"
    >
      <Paper sx={modalStyle}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography id="invoice-details-modal-title" variant="h5" component="h2" fontWeight="bold">
            Invoice Details
          </Typography>
          <IconButton onClick={onClose} aria-label="close">
            <CloseIcon />
          </IconButton>
        </Box>
        {renderContent()}
      </Paper>
    </Modal>
  );
};

export default InvoiceModal;