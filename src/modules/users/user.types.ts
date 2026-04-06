export interface IUserResponse {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  organizationId?: string;
  lastLoginAt?: Date;
  createdAt: Date;
}