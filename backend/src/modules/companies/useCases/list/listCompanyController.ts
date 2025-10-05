import { CompanyRepository } from "@modules/companies/infra/prisma/repositories/companyRepository";
import { Request, Response } from "express";
import { ListCompanyUseCase } from "./listCompanyUseCase";

export class ListCompanyController {
  async handle(req: Request, res: Response) {

    const {
      page = "1",
      take = "10",
      search = "",
      orderField = "name",
      orderDirection = "asc",
    } = req.query;

    const repository = new CompanyRepository();
    const useCase = new ListCompanyUseCase(repository);

    const result = await useCase.execute({
      page: Number(page),
      take: Number(take),
      search: String(search),
      orderField: String(orderField),
      orderDirection: orderDirection === "desc" ? "desc" : "asc",
    });
    
    return res.json(result);
    
  }
}