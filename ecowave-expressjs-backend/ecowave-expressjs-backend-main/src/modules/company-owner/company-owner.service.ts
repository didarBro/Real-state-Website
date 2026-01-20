import { OwnerHonoredModel } from "./company-owner.model";
import { IOwnerHonored } from "./company-owner.interface";

export class CompanyOwnerService {
  static async create(payload: IOwnerHonored) {
    const created = await OwnerHonoredModel.create(payload);
    return created;
  }

  static async getAll() {
    return OwnerHonoredModel.find().sort({ createdAt: -1 });
  }

  static async getBySlug(slug: string) {
    return OwnerHonoredModel.findOne({ slug });
  }

  static async update(slug: string, payload: Partial<IOwnerHonored>) {
    return OwnerHonoredModel.findOneAndUpdate({ slug }, payload, { new: true });
  }

  static async remove(slug: string) {
    return OwnerHonoredModel.findOneAndDelete({ slug });
  }
}
