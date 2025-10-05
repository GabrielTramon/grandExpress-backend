import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { Request, Response } from "express";

import { CreateCompanyDTO } from "@modules/companies/dtos/createCompanyDTO";
import { CompanyRepository } from "@modules/companies/infra/prisma/repositories/companyRepository";
import { CreateCompanyUseCase } from "./createCompanyUseCase";

export class CreateCompanyController {
  async handle(req: Request, res: Response): Promise<Response> {
    const createCompanyDTO = plainToInstance(CreateCompanyDTO, req.body);

    const errors = await validate(createCompanyDTO);
    if (errors.length > 0) {
      return res.status(400).json(errors);
    }

    const createdById = req.headers["x-company-id"] as string;
    const companyRepository = new CompanyRepository();
    const createCompanyController = new CreateCompanyUseCase(companyRepository);

    try {
      const company = await createCompanyController.createCompany(
        createCompanyDTO,
        createdById
      );
      return res.status(201).json(company);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }
}
