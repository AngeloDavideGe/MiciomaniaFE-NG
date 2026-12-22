import { IconFunction } from '../functions/icons.function';

export interface PulsanteNavbar {
  id: string;
  icon: IconFunction;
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

export interface AudioTrack {
  url: string;
  title: string;
  artist: string;
  artwork: string;
}
