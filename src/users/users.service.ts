import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UserEntity } from './entities/user.entity.js';
import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto): Promise<string> {
    // Cek Jika email sudah Di gunakan
    const emailExist = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });

    if (emailExist) {
      throw new ConflictException('Email sudah digunakan');
    }

    // create user
    const userData = await this.prisma.user.create({
      data: createUserDto,
    });

    return `user dengan nama #${userData.name} Berhasil Di Buat`;
  }

  async findAll(): Promise<UserEntity[]> {
    // Ambil Data user Di Db Mengugnakan prisma
    const userData = await this.prisma.user.findMany();

    return userData.map((user) => new UserEntity(user));
  }

  async findOne(id: string): Promise<UserEntity> {
    // ambil Data user di DB menggunakan Prisma hanya berdasarkan parameter id nya
    const userData = await this.prisma.user.findUnique({
      where: {
        id: id,
      },
    });

    // Pengecekan id
    if (!userData) {
      throw new NotFoundException('Data user tidak ditemukan');
    }

    return new UserEntity(userData);
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<UserEntity> {
    // ambil Data user di DB menggunakan Prisma hanya berdasarkan parameter id nya
    const userData = await this.prisma.user.findUnique({
      where: {
        id: id,
      },
    });

    // Pengecekan id
    if (!userData) {
      throw new NotFoundException('Data user tidak ditemukan');
    }

    // cek email Jika Sudah di gunakan
    if (updateUserDto.email && updateUserDto.email !== userData.email) {
      const emailExist = await this.prisma.user.findUnique({
        where: { email: updateUserDto.email },
      });

      if (emailExist) {
        throw new NotFoundException('Data Email user Sudah Digunakan');
      }
    }

    console.log('userData', userData);

    // update Data user
    const userupdate = await this.prisma.user.update({
      where: { id: id },
      data: updateUserDto,
    });

    return new UserEntity(userupdate);
  }

  async remove(id: string): Promise<string> {
    // Cari Data user berdasarkan id
    const userData = await this.prisma.user.findUnique({
      where: { id: id },
    });

    if (!userData) {
      throw new NotFoundException('Data user Tidak ditemukan');
    }

    // Hapus Data user
    const UserDelate = await this.prisma.user.delete({
      where: { id: id },
    });

    return `data user #${userData.name} Berhasil Dihapus`;
  }
}
