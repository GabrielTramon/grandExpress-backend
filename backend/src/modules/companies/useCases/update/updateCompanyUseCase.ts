import { UpdateCompanyDTO } from "@modules/companies/dtos/updateCompanyDTO";
import { ICompanyRepository } from "../../repositories/ICompanyRepository";
import { CompanyEntity } from "@modules/companies/entities/company";

export class UpdateCompanyUseCase {
  constructor(private companyRepository: ICompanyRepository) {}

  async update(id: string, data: UpdateCompanyDTO): Promise<CompanyEntity> {
    const existingCompnay = await this.companyRepository.findById(id);
    if (!existingCompnay) {
      throw new Error("Empresa não encontrado");
    }

    const updatedData = {
      ...data,
    };

    const updateCompany = await this.companyRepository.update(id, updatedData);

    return updateCompany;
  }
}
