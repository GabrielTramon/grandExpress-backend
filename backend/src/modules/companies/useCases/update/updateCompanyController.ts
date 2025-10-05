import { Request, Response } from "express";
import { UpdateCompanyUseCase } from "./updateCompanyUseCase";


export class UpdateCompanyController {
  constructor(private updateCompanyUseCase: UpdateCompanyUseCase) {}

  async handle(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const data = req.body;

      const updateCompany = await this.updateCompanyUseCase.update(id, data);

      return res.status(200).json(updateCompany);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  }
}