import React from 'react';
import {Table,TableBody,TableCell,TableContainer,TableHead,TableRow, Paper, Chip,Typography} from '@mui/material';
import { type Invoice } from '../../types';

interface InvoiceListProps {
  invoices: Invoice[];
  onRowClick: (id: number) => void;
}
const getStatusChip = (paid: boolean) => {
  if (paid) {
    return <Chip label="Paid" color="success" size="small" />;
  }
  return <Chip label="Pending" color="warning" size="small" />;
};

const InvoiceList: React.FC<InvoiceListProps> = ({ invoices, onRowClick }) => {
  if (!invoices || invoices.length === 0) {
    return (
      <Paper sx={{ p: 4, textAlign: 'center', mt: 4 }}>
        <Typography variant="h6">No Invoices Found</Typography>
        <Typography color="text.secondary">There are currently no invoices to display.</Typography>
      </Paper>
    );
  }

  return (
    <TableContainer component={Paper} elevation={2}>
      <Table sx={{ minWidth: 650 }} aria-label="invoices table">
        <TableHead sx={{ bgcolor: 'grey.200' }}>
          <TableRow>
            <TableCell sx={{ fontWeight: 'bold' }}>Vendor Name</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }} align="right">Amount</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }} align="center">Status</TableCell>
            <TableCell sx={{ fontWeight: 'bold' }}>Due Date</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow
              key={invoice.id}
              onClick={() => onRowClick(invoice.id)}
              hover
              sx={{ cursor: 'pointer' }}
            >
              <TableCell component="th" scope="row">
                {invoice.vendorName}
              </TableCell>
              <TableCell align="right">
                ${invoice.amount.toFixed(2)}
              </TableCell>
              <TableCell align="center">{getStatusChip(invoice.paid)}</TableCell>
              <TableCell>{new Date(invoice.dueDate).toLocaleDateString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default InvoiceList;