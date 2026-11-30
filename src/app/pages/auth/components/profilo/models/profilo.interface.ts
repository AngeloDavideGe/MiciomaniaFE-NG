export interface EditUserFormValue {
  account: {
    nome: string;
    email: string;
  };
  profile: {
    compleanno: string;
  };
  social: {
    piattaforma: string;
    link: string;
  }[];
  iscrizione: {
    squadra: string;
    regione: string;
    provincia: string;
  };
}

export interface ChangePasswordFormValue {
  password: string;
  newPassword: string;
  confirmPassword: string;
}
