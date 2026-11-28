import type { User as PrismaUser, } from '../../generated/prisma/client.js';

export class UserEntity implements PrismaUser {
  id: string;
  email: string;
  name: string | null;
  address: string | null;
  job: string | null;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<UserEntity>){
    Object.assign(this, partial)
  }

}
