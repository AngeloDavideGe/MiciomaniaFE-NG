import { SafeHtml } from '@angular/platform-browser';
import type { IconFunction } from '../functions/icons.function';

export interface PulsanteNavbar {
  id: string;
  icon: SafeHtml;
  text: string;
  azione: Function;
  condition: boolean;
}

export interface iTab {
  id: string;
  label?: string;
  color?: string;
  icona?: IconFunction;
  azione?: (id?: string) => void;
}

export interface ISidebarItem {
  id: string;
  nome: string;
  icona: IconFunction;
}
