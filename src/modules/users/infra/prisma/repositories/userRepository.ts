import { CreateUserDTO } from "modules/users/dtos/createUserDTO";
import { UserEntity } from "modules/users/entities/userEntity";
import { IUserRepository } from "modules/users/repositories/IUserRepository";
import { prisma } from "prismaClient";
import bcrypt from "bcrypt";
import { ListUserDTO } from "@modules/users/dtos/listUserDTO";
import { UpdateUserDTO } from "@modules/users/dtos/updateUserDTO";

export class UserRepository implements IUserRepository {
  async create(data: CreateUserDTO, createdById: string): Promise<UserEntity> {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await prisma.users.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
        phone: data.phone,
        role: data.role,
        companyId: data.companyId,
        nationalId: data.nationalId,
        isDeleted: false,
        createdById,
      },
    });

    return user;
  }

  async findAll({
    page,
    take,
    search,
    orderField,
    orderDirection,
  }: ListUserDTO) {
    return await prisma.users.findMany({
      where: {
        isDeleted: false,
        OR: search
          ? [
              { name: { contains: search, mode: "insensitive" } },
              { email: { contains: search, mode: "insensitive" } },
            ]
          : undefined, // 👈 se não tem search, ignora
      },
      orderBy: {
        [orderField]: orderDirection,
      },
      skip: (page - 1) * take,
      take,
    });
  }

  async countAll(params: Partial<ListUserDTO>): Promise<number> {
    const { search } = params;

    const where: any = {
      isDeleted: false,
    };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
        { national: { contains: search } },
        { contact: { contains: search } },
      ];
    }

    return await prisma.users.count({ where });
  }

  async findById(id: string): Promise<UserEntity | null> {
    const user = await prisma.users.findUnique({
      where: { id },
    });

    if (!user || user.isDeleted) return null;

    return user
  }

  async update(id: string, data: UpdateUserDTO): Promise<UserEntity> {
    const hashedPassword = data.password
      ? await bcrypt.hash(data.password, 10)
      : undefined;

    const updatedUser = await prisma.users.update({
      where: { id },
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
        phone: data.phone,
        role: data.role,
        companyId: data.companyId,
        nationalId: data.nationalId,
        updatedAt: new Date(),
      },
    });

    return updatedUser
  }

  async delete(id: string, deletedById: string): Promise<void> {
    await prisma.users.update({
      where: { id },
      data: {
        isDeleted: true,
        deletedAt: new Date(),
        deletedById,
      },
    });
  }
}
