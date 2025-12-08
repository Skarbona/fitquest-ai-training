// Prisma utility functions

import { prisma } from './client';

// Find user by email using Prisma
export async function findUserByEmail(email: string) {
  try {
    return await prisma.user.findUnique({
      where: { email },
    });
  } catch (error) {
    console.error('Prisma findUserByEmail error:', error);
    return null;
  }
}

// Find user by ID using Prisma
export async function findUserById(id: string) {
  try {
    return await prisma.user.findUnique({
      where: { id },
    });
  } catch (error) {
    console.error('Prisma findUserById error:', error);
    return null;
  }
}

