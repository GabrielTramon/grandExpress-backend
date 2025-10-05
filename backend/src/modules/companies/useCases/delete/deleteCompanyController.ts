import { Request, Response } from "express";
import { DeleteCompanyUseCase } from "./deleteCompanyUseCase";


export class DeleteCompanyController {
  constructor(private deleteUserUseCase: DeleteCompanyUseCase) {}

  async handle(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    const deletedById = req.headers["x-user-id"] as string;

    try {
      await this.deleteUserUseCase.delete(id, deletedById);
      return res.status(200).json({ message: "Usuário deletado com sucesso" });
    } catch (error: any) {
      return res.status(400).json({ error: error.message || "Erro ao deletar o usuário." });
    }
  }
}