import { Router } from "express";
import { CreateUserController } from "../useCases/create/createUserController";
import { ListUserController } from "../useCases/list/listUserController";
import { ListByIdController } from "../useCases/ListById/listByIdController";
import { ListByIdUseCase } from "../useCases/ListById/listByIdUseCase";
import { UserRepository } from "../infra/prisma/repositories/userRepository";
import { UpdateUserUseCase } from "../useCases/update/updateUserUseCase";
import { UpdateUserController } from "../useCases/update/updateUserController";
import { DeleteUserUseCase } from "../useCases/delete/deleteUserUseCase";
import { DeleteUserController } from "../useCases/delete/deleteUserController";

const userRoutes = Router();
const userRepository = new UserRepository();

const createUserController = new CreateUserController();
userRoutes.post("/create", (req, res) => {
  createUserController.handle(req, res);
});

const listUserController = new ListUserController();
userRoutes.get("/list", (req, res) => {
  listUserController.handle(req, res);
});

const listByIdUseCase = new ListByIdUseCase(userRepository)
const listByIdController = new ListByIdController(listByIdUseCase);
userRoutes.get("/list/:id", (req, res) => {
  listByIdController.handle(req, res);
});

const updateUseCase = new UpdateUserUseCase(userRepository)
const updateController = new UpdateUserController(updateUseCase);
userRoutes.put("/update/:id", (req, res) => {
  updateController.handle(req, res);
});

const deleteUserUseCase = new DeleteUserUseCase(userRepository);
const deleteUserController = new DeleteUserController(deleteUserUseCase);
userRoutes.patch("/delete/:id", (req, res) => {
  return deleteUserController.handle(req, res);
});

export { userRoutes };
