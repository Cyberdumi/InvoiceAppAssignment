export interface User {
  id: number;
  email: string;
  name: string;
}

export interface Invoice {
  id: number;
  vendorName: string; 
  amount: number;
  dueDate: string;
  description: string; 
  paid: boolean; 
  createdAt: string;
  updatedAt: string;
}
export interface InvoicesResponse {
  data: Invoice[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface ApiError {
  message: string;
  statusCode: number;
  timestamp: string;
  path: string;
}
export interface RootState {
  auth: {
    user: any;
    token: string | null;
    loading: boolean;
    error: string | null;
  };
}