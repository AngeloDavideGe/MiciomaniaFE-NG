import { FormControl, FormGroup, ValidatorFn } from '@angular/forms';
import { IconFunction } from '../functions/icons.function';

export type RecordStrutturaMultiForm = Record<string, StrutturaMultiForm>;

export interface StrutturaMultiForm {
  nome: string;
  struttura: RecordStruttura;
  tipo?: 'group' | 'array';
  initialArray?: Record<string, any>[];
}

export type RecordStruttura = Record<string, StrutturaForm>;
export type FormInterface = Record<string, FormControl<string | null>>;
export type BuildInterface = Record<string, (string | ValidatorFn[])[]>;

export interface StrutturaForm {
  titolo: string;
  validators: ValidatorFn[];
  tipo: tipoForm;
  valueInit?: string;
  errorMessage?: string;
  readonly?: boolean;
  optionsSelect?: string[];
  checkbox?: ICheckBox[];
  file?: TipoFileForm;
  onChange?: (value: any, form: FormGroup<FormInterface>) => void;
}

export type tipoForm =
  | 'Select'
  | 'Text'
  | 'Textarea'
  | 'Password'
  | 'Checkbox'
  | 'Date'
  | 'File';

export interface TipoFileForm {
  previewUrl?: string | ArrayBuffer | null;
  allowedExtensions: string[];
  allowedTypes: string[];
  accept: string;
}

export interface ICheckBox {
  id: string;
  testo: string;
  icon?: IconFunction;
}

export interface ChangeCheckEvent {
  checked: boolean;
  item: ICheckBox;
}
