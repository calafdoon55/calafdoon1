export interface RegisterUserInput {
  phone: string;
  password?: string;
  refCode?: string;
  source?: string;
}

export interface TaskUpdateInput {
  phone: string;
  action: 'TASK_APP' | 'TASK_FB';
}

export interface PayoutUpdateInput {
  userId: string;
  payoutStatus: string;
  notes?: string;
}

export interface FilterParams {
  gender?: 'MALE' | 'FEMALE';
  minAge?: number;
  maxAge?: number;
  city?: string;
  country?: string;
  religiousCommitment?: 'VERY_PRACTICING' | 'PRACTICING' | 'MODERATE';
  maritalStatus?: 'SINGLE' | 'DIVORCED' | 'WIDOWED';
  clanHeritage?: string;
  search?: string;
}

