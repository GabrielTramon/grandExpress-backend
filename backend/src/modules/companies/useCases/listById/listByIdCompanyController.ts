import { Request, Response } from "express";
import { ListByIdUseCase } from "./listByIdCompanyUseCase";


export class ListByIdController {
  constructor(private findByIdUseCase: ListByIdUseCase) {}

  async handle(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params; 
      const user = await this.findByIdUseCase.findById(id);

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      return res.status(200).json(user);
    } catch (error: any) {
      return res.status(500).json({ message: error.message || "Internal server error" });
    }
  }
}