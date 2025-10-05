import { ICompanyRepository } from "@modules/companies/repositories/ICompanyRepository";

export class DeleteCompanyUseCase {
  constructor(private userRepository: ICompanyRepository) {}

  async delete(id: string, deletedById: string): Promise<void> {
    const userExists = await this.userRepository.findById(id);

    if (!userExists) {
      throw new Error("Empresa não encontrado");
    }

    await this.userRepository.delete(id, deletedById);
  }
}