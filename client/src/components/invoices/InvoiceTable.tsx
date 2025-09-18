import React from 'react';
import type { Invoice } from '../../types';

interface InvoiceTableProps {
  invoices: Invoice[];
  onRowClick: (invoice: Invoice) => void;
  loading?: boolean;
}

const InvoiceTable: React.FC<InvoiceTableProps> = ({ invoices, onRowClick, loading }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: '2-digit'
    });
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm">
        <div className="animate-pulse p-8">
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="bg-gradient-to-r from-blue-400 to-purple-400 px-6 py-4">
        <div className="grid grid-cols-12 gap-4 text-white font-medium text-sm">
          <div className="col-span-1">
            <input 
              type="checkbox" 
              className="rounded border-white/30 bg-white/20 text-blue-600 focus:ring-blue-500"
            />
          </div>
          <div className="col-span-1">Date</div>
          <div className="col-span-2">Payee</div>
          <div className="col-span-3">Description</div>
          <div className="col-span-2">Due Date</div>
          <div className="col-span-2">Amount</div>
          <div className="col-span-1">Status</div>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {invoices.map((invoice) => (
          <div
            key={invoice.id}
            onClick={() => onRowClick(invoice)}
            className="grid grid-cols-12 gap-4 px-6 py-4 hover:bg-gray-50 cursor-pointer transition-colors"
          >
            <div className="col-span-1 flex items-center">
              <input 
                type="checkbox" 
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                onClick={(e) => e.stopPropagation()}
              />
            </div>

            <div className="col-span-1 flex items-center text-sm text-gray-900">
              {formatDate(invoice.createdAt)}
            </div>

            
            <div className="col-span-2 flex items-center text-sm text-gray-900 font-medium">
              {invoice.vendorName}
            </div>

            <div className="col-span-3 flex items-center text-sm text-gray-600">
              {invoice.description}
            </div>

            <div className="col-span-2 flex items-center text-sm text-gray-900">
              {formatDate(invoice.dueDate)}
            </div>

            <div className="col-span-2 flex items-center text-sm text-gray-900 font-medium">
              {formatAmount(invoice.amount)}
            </div>

            <div className="col-span-1 flex items-center">
              <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                invoice.paid 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {invoice.paid ? 'Paid' : 'Open'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {invoices.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No invoices</h3>
            <p className="mt-1 text-sm text-gray-500">Get started by creating your first invoice.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoiceTable;