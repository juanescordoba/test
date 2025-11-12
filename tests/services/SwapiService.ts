import { ApiRoot } from "../core/ApiRoot";
import { People } from "../models/People";
import { Vehicle } from "../models/Vehicle";

export class SwapiService {
  private readonly api: ApiRoot;

  constructor(apiRoot?: ApiRoot) {
    this.api = apiRoot ?? new ApiRoot("https://swapi.dev/api/");
  }

  async getPersonById(id: number): Promise<People> {
    return await this.api.get<People>(`people/${id}/`);
  }

  async getVehicleByUrl(url: string): Promise<Vehicle> {
    return await this.api.get<Vehicle>(url);
  }
}
