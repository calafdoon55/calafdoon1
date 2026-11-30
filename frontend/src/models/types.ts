export const Gender = {
  MALE: 'MALE',
  FEMALE: 'FEMALE',
} as const;
export type Gender = (typeof Gender)[keyof typeof Gender];

export const MaritalStatus = {
  SINGLE: 'SINGLE',
  DIVORCED: 'DIVORCED',
  WIDOWED: 'WIDOWED',
} as const;
export type MaritalStatus = (typeof MaritalStatus)[keyof typeof MaritalStatus];

export const ReligiousLevel = {
  VERY_PRACTICING: 'VERY_PRACTICING',
  PRACTICING: 'PRACTICING',
  MODERATE: 'MODERATE',
} as const;
export type ReligiousLevel = (typeof ReligiousLevel)[keyof typeof ReligiousLevel];

export interface ProfileDTO {
  id: string;
  fullName: string;
  gender: Gender;
  age: number;
  city: string;
  country: string;
  originCity: string | null;
  maritalStatus: MaritalStatus;
  hasChildren: boolean;
  childrenCount: number;
  profession: string;
  educationLevel: string;
  religiousCommitment: ReligiousLevel;
  prayerHabit: string;
  quranHafiz: string;
  dressOrSunnah: string;
  polygamyStatus: string | null;
  clanHeritage: string | null;
  aboutMe: string;
  partnerExpectations: string;
  photoUrl: string | null;
  photoBlurred: boolean;
  waliName: string | null;
  waliPhone: string | null;
  waliRelation: string | null;
  isVerified: boolean;
  createdAt: string;
}

export interface FilterParams {
  gender?: Gender;
  minAge?: number;
  maxAge?: number;
  city?: string;
  country?: string;
  religiousCommitment?: ReligiousLevel;
  maritalStatus?: MaritalStatus;
  clanHeritage?: string;
  search?: string;
}

export interface CreateProfileInput {
  fullName: string;
  gender: Gender;
  age: number;
  city: string;
  country: string;
  originCity?: string;
  maritalStatus: MaritalStatus;
  hasChildren: boolean;
  childrenCount: number;
  profession: string;
  educationLevel: string;
  religiousCommitment: ReligiousLevel;
  prayerHabit: string;
  quranHafiz: string;
  dressOrSunnah: string;
  polygamyStatus?: string;
  clanHeritage?: string;
  aboutMe: string;
  partnerExpectations: string;
  photoUrl?: string;
  photoBlurred?: boolean;
  waliName?: string;
  waliPhone?: string;
  waliRelation?: string;
}
