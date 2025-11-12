import { BasePage } from "../core/BasePage";
import { People } from "../models/People";
import { Vehicle } from "../models/Vehicle";

export class PeoplePage extends BasePage {

  async renderPersonData(people: People, vehicles: Vehicle[]): Promise<void> {
    console.log("\n🧍 Información del personaje:");
    console.log(`Nombre: ${people.name}`);
    console.log(`Altura: ${people.height} cm`);
    console.log(`Peso: ${people.mass} kg`);
    console.log(`Género: ${people.gender}`);
    console.log("\n Vehículos:");
    if (vehicles.length === 0) {
      console.log("No tiene vehículos registrados.");
    } else {
      vehicles.forEach((v, i) => console.log(`${i + 1}. ${v.name} (${v.model})`));
    }
  }
}
