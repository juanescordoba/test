import { test, expect } from "@playwright/test";
import { SwapiService } from "../services/SwapiService";
import { PeoplePage } from "../pages/PeoplePage";

test("Debe mostrar la información básica y vehículos de un personaje", async ({ page }) => {
    const service = new SwapiService();

    const people = await service.getPersonById(1);
    const vehicles = await Promise.all(
        people.vehicles.map((url) => service.getVehicleByUrl(url))
    );

    const peoplePage = new PeoplePage(page);
    await peoplePage.renderPersonData(people, vehicles); 

    expect(people.name).toBe("Luke Skywalker");
    expect(Array.isArray(vehicles)).toBeTruthy();
});

test("Validar personaje sin vehículos", async ({ page }) => {
    const service = new SwapiService();
    const people = await service.getPersonById(2);
    const vehicles: any[] = [];
  
    const peoplePage = new PeoplePage(page);
    await peoplePage.renderPersonData(people, vehicles);
  
    expect(people.vehicles.length).toBe(0);
  });