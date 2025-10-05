import { CreateCompanyDTO } from "@modules/companies/dtos/createCompanyDTO";
import { CompanyEntity } from "@modules/companies/entities/company";
import { ICompanyRepository } from "@modules/companies/repositories/ICompanyRepository";

export class CreateCompanyUseCase {
  constructor(private companyRepository: ICompanyRepository) {}

  async createCompany(data: CreateCompanyDTO, createdById: string): Promise<CompanyEntity> {
    const companies = await this.companyRepository.create(data, createdById);
    return companies;
  }
}
