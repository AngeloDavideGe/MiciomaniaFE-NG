import type { IconFunction } from '../functions/icons.function';

export interface ToggleProps {
  titolo: string;
  icona?: IconFunction;
  image?: string;
  menuElementi: MenuElements[];
}

export interface MenuElements {
  azione: Function;
  testo: string;
  sottotitolo?: string;
  icona?: IconFunction;
  image?: string;
  selezionato?: boolean;
  condition: boolean;
}

export interface ToggleStyles {
  top?: string;
  height?: string;
  width?: string;
  transform?: string;
  left?: string | number;
  right?: string | number;
  position?: string;
}
