import { prisma } from './db';
import { FilterParams, CreateProfileInput } from '@/models/types';
import { Prisma } from '@prisma/client';

export class ProfileService {
  static async getProfiles(filters: FilterParams) {
    const where: Prisma.ProfileWhereInput = {};

    if (filters.gender) {
      where.gender = filters.gender;
    }

    if (filters.minAge || filters.maxAge) {
      where.age = {};
      if (filters.minAge) where.age.gte = Number(filters.minAge);
      if (filters.maxAge) where.age.lte = Number(filters.maxAge);
    }

    if (filters.city) {
      where.city = { contains: filters.city, mode: 'insensitive' };
    }

    if (filters.country) {
      where.country = { contains: filters.country, mode: 'insensitive' };
    }

    if (filters.religiousCommitment) {
      where.religiousCommitment = filters.religiousCommitment;
    }

    if (filters.maritalStatus) {
      where.maritalStatus = filters.maritalStatus;
    }

    if (filters.clanHeritage) {
      where.clanHeritage = { contains: filters.clanHeritage, mode: 'insensitive' };
    }

    if (filters.search) {
      const s = filters.search;
      where.OR = [
        { fullName: { contains: s, mode: 'insensitive' } },
        { city: { contains: s, mode: 'insensitive' } },
        { profession: { contains: s, mode: 'insensitive' } },
        { aboutMe: { contains: s, mode: 'insensitive' } },
        { originCity: { contains: s, mode: 'insensitive' } },
      ];
    }

    return await prisma.profile.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }

  static async getProfileById(id: string) {
    return await prisma.profile.findUnique({
      where: { id },
    });
  }

  static async createProfile(data: CreateProfileInput) {
    return await prisma.profile.create({
      data: {
        ...data,
        isVerified: true,
      },
    });
  }

  static async getStats() {
    const [total, males, females, verified] = await Promise.all([
      prisma.profile.count(),
      prisma.profile.count({ where: { gender: 'MALE' } }),
      prisma.profile.count({ where: { gender: 'FEMALE' } }),
      prisma.profile.count({ where: { isVerified: true } }),
    ]);

    return { total, males, females, verified };
  }
}

