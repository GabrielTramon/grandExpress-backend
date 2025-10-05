
import { ListCompanyDTO } from "@modules/companies/dtos/listCompanyDTO";
import { CompanyEntity } from "@modules/companies/entities/company";
import { ICompanyRepository } from "@modules/companies/repositories/ICompanyRepository";

export class ListCompanyUseCase {
  constructor(private companyRepository: ICompanyRepository) {}

  async execute(
    params: ListCompanyDTO
  ): Promise<{ data: CompanyEntity[]; totalPages: number }> {
    const { page = 1, take = 10, orderField, orderDirection, search } = params;

    const data = await this.companyRepository.findAll({
      page,
      take,
      search,
      orderField,
      orderDirection,
    });

    const total = await this.companyRepository.countAll(params);
    const totalPages = Math.ceil(total / take);

    return { data, totalPages };
  }
}