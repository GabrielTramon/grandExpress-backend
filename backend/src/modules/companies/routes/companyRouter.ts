import { Router } from "express";
import { CompanyRepository } from "../infra/prisma/repositories/companyRepository";
import { CreateCompanyController } from "../useCases/create/createCompanyController";
import { ListCompanyController } from "../useCases/list/listCompanyController";
import { ListByIdController } from "../useCases/listById/listByIdCompanyController";
import { ListByIdUseCase } from "../useCases/listById/listByIdCompanyUseCase";
import { UpdateCompanyUseCase } from "../useCases/update/updateCompanyUseCase";
import { UpdateCompanyController } from "../useCases/update/updateCompanyController";
import { DeleteCompanyUseCase } from "../useCases/delete/deleteCompanyUseCase";
import { DeleteCompanyController } from "../useCases/delete/deleteCompanyController";

const companyRoutes = Router();
const companyRepository = new CompanyRepository();

const createCompanyController = new CreateCompanyController();
companyRoutes.post("/create", (req, res) => {
  createCompanyController.handle(req, res);
});

const listCompanyController = new ListCompanyController();
companyRoutes.get("/list", (req, res) => {
  listCompanyController.handle(req, res);
});

const listByIdUseCase = new ListByIdUseCase(companyRepository);
const listByIdCompanyController = new ListByIdController(listByIdUseCase);
companyRoutes.get("/list/:id", (req, res) => {
  listByIdCompanyController.handle(req, res);
});

const updateCompanyUseCase = new UpdateCompanyUseCase(companyRepository);
const updateCompnayController = new UpdateCompanyController(
  updateCompanyUseCase
);
companyRoutes.put("/update/:id", (req, res) => {
  updateCompnayController.handle(req, res);
});

const deleteCompanyUseCase = new DeleteCompanyUseCase(companyRepository);
const deleteCompanyController = new DeleteCompanyController(
  deleteCompanyUseCase
);
companyRoutes.patch("/delete/:id", (req, res) => {
  deleteCompanyController.handle(req, res);
});

export { companyRoutes };
