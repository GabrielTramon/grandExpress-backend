import { CreateUserDTO } from "../dtos/createUserDTO";
import { ListUserDTO } from "../dtos/listUserDTO";
import { UpdateUserDTO } from "../dtos/updateUserDTO";
import { UserEntity } from "../entities/userEntity";

export interface IUserRepository {
  create(data: CreateUserDTO, createdById: string): Promise<UserEntity>;
  findAll(params: ListUserDTO): Promise<UserEntity[]>;
  findById(id: string): Promise<UserEntity | null>;
  countAll(params: Partial<ListUserDTO>): Promise<number>;
  update(id: string, data: UpdateUserDTO): Promise<UserEntity>;
  delete(id: string, deletedById: string): Promise<void>;
}
