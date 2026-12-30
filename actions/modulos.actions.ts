import { Page } from '@playwright/test';
import { ModulosLocators } from '../locators/modulos.locators';

export class ModulosActions {
  constructor(private page: Page) {}

  async abrirModulo(modulo: string) {
    await this.page.goto(ModulosLocators[modulo].ruta);
  }
}
