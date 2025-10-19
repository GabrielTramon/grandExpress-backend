import { UserEntity } from "@modules/users/entities/userEntity";
import { CreateCompanyDTO } from "../dtos/createCompanyDTO";
import { ListCompanyDTO } from "../dtos/listCompanyDTO";
import { CompanyEntity } from "../entities/company";
import { UpdateCompanyDTO } from "../dtos/updateCompanyDTO";

export interface ICompanyRepository {
  create(data: CreateCompanyDTO, createdById: string): Promise<CompanyEntity>;
  findAll(params: ListCompanyDTO): Promise<CompanyEntity[]>;
  findById(id: string): Promise<CompanyEntity | null>;
  countAll(params: Partial<ListCompanyDTO>): Promise<number>;
  update(id: string, data: UpdateCompanyDTO): Promise<CompanyEntity>;
  delete(id: string, deletedById: string): Promise<void>;
}
