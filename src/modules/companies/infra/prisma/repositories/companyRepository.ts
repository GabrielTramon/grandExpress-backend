import { CreateCompanyDTO } from "@modules/companies/dtos/createCompanyDTO";
import { ListCompanyDTO } from "@modules/companies/dtos/listCompanyDTO";
import { UpdateCompanyDTO } from "@modules/companies/dtos/updateCompanyDTO";
import { CompanyEntity } from "@modules/companies/entities/company";
import { ICompanyRepository } from "@modules/companies/repositories/ICompanyRepository";
import { prisma } from "prismaClient";

export class CompanyRepository implements ICompanyRepository {
  async create(
    data: CreateCompanyDTO,
    createdById: string
  ): Promise<CompanyEntity> {
    const company = await prisma.companies.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        city: data.city,
        address: data.address,
        companyNumber: data.companyNumber,
        isDeleted: false,
        createdById,
      },
    });

    return company;
  }

  async findAll({
    page,
    take,
    search,
    orderField,
    orderDirection,
  }: ListCompanyDTO) {
    return await prisma.companies.findMany({
      where: {
        isDeleted: false,
        OR: search
          ? [{ name: { contains: search, mode: "insensitive" } }]
          : undefined, // 👈 se não tem search, ignora
      },
      orderBy: {
        [orderField]: orderDirection,
      },
      skip: (page - 1) * take,
      take,
    });
  }

  async countAll(params: Partial<ListCompanyDTO>): Promise<number> {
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

    return await prisma.companies.count({ where });
  }
  async findById(id: string): Promise<CompanyEntity | null> {
    const company = await prisma.companies.findUnique({
      where: { id },
    });

    if (!company || company.isDeleted) return null;

    return company;
  }

  async update(id: string, data: UpdateCompanyDTO): Promise<CompanyEntity> {

    const updateCompanies = await prisma.companies.update({
      where: { id },
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        city: data.city,
        address: data.address,
        companyNumber: data.companyNumber,
        isDeleted: false,
        updatedAt: new Date(),
      },
    });

    return updateCompanies;
  }

  async delete(id: string, deletedById: string): Promise<void> {
    await prisma.companies.update({
      where: { id },
      data: {
        isDeleted: true,
        deletedAt: new Date(),
        deletedById,
      },
    });
  }
}
