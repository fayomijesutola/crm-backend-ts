export interface ILeadsByStage {
  stage: string;
  count: number;
}

export interface IDashboardData {
  leadsByStage: ILeadsByStage[];
  overdueReminders: any[];
  recentActivities: any[];
  totalContacts: number;
  totalLeads: number;
  totalValue: number;
}