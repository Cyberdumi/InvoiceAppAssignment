export interface RootState {
  auth: {
    user: any;
    token: string | null;
    loading: boolean;
    error: string | null;
  };
}