import { CompanyEntity } from "@modules/companies/entities/company";
import { ICompanyRepository } from "@modules/companies/repositories/ICompanyRepository";

export class ListByIdUseCase {
  constructor(private userRepository: ICompanyRepository) {}

  async findById(id: string): Promise<CompanyEntity | null> {
    const user = await this.userRepository.findById(id);
    return user;
  }
}
