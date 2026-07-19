export interface DashboardData {
  outstanding_amount: number;
  paid_invoices: number;
  partially_paid_invoices: number;
  pending_invoices: number;
  total_clients: number;
  total_invoices: number;
  total_received: number;
  total_revenue: number;
  total_students: number;
  total_workshops: number;
}

export interface DashboardResponse {
  success: boolean;
  dashboard: DashboardData;
}