export interface ILang {
  Home: {
    Notifiche: string;
    Impostazioni: string;
    AccountUtente: string;
    AggiungiAccount: string;
    EsciAccount: string;
    Benvenuti: string;
    Descrizione: string;
    CardsTitle: string;
    Toggle: {
      Account: string;
      Profilo: string;
      Ruoli: string;
      Interazioni: string;
      Auth: string;
      Esci: string;
      Login: string;
      Lingua: string;
      Cursore: string;
      CursoreContagocce: string;
      CursorePiuma: string;
      CursoreFulmine: string;
      CursoreBacchetta: string;
      CursoreCacciavite: string;
      CursoreDisattiva: string;
      Modalita: string;
      Light: string;
      Dark: string;
      LogoutTitolo: string;
      LogoutMessaggio: string;
    };
    AccountMenuTitolo: string;
    LogoutAllTitolo: string;
    LogoutAllMessaggio: string;
    Social: {
      Titolo: string;
      Descrizione: string;
    };
    Footer: {
      LinkUtili: string;
      Info: string;
      Supporto: string;
    };
    Card1: {
      titolo: string;
      descrizione: string;
      bottone: string;
    };
    Card2: {
      titolo: string;
      descrizione: string;
      bottone: string;
    };
    Card3: {
      titolo: string;
      descrizione: string;
      bottone: string;
    };
    Card4: {
      titolo: string;
      descrizione: string;
      bottone: string;
    };
    Card5: {
      titolo: string;
      descrizione: string;
      bottone: string;
    };
  };
  Feature: {
    Navbar: {
      Home: string;
      Manga: string;
      Canzoni: string;
      Giochi: string;
      Post: string;
      Classifica: string;
      CercaUtenti: string;
      CercaUtentiPlaceholder: string;
      NessunUtenteTrovato: string;
    };
    Opere: {
      cercaPlaceholder: string;
      nessunaOperaTrovata: string;
      copertinaAlt: string;
    };
  };
  Feed: {
    Titolo: string;
    Descrizione: string;
    NessunPost: string;
    DescrizioneVuoto: string;
    NessunaFoto: string;
    DescrizioneVuotoFoto: string;
    NessunTesto: string;
    DescrizioneVuotoTesto: string;
    PostPrecedenti: string;
    Tabs: {
      Tutti: string;
      Foto: string;
      Testo: string;
    };
    Azioni: {
      MiPiace: string;
      MiPiaceAttivo: string;
      Commenta: string;
      Condividi: string;
      Salva: string;
      Salvato: string;
    };
  };
  Canzoni: {
    Titolo: string;
    Descrizione: string;
    CercaPlaceholder: string;
    CategorieTitolo: string;
    BottoneAscolta: string;
    Toolbar: {
      AlbumDisponibili: string;
      CanzoniTotali: string;
    };
    Categorie: {
      Tutte: string;
      Preferite: string;
    };
  };
  Giochi: {
    Titolo: string;
    Descrizione: string;
    CercaPlaceholder: string;
    BottoneGioca: string;
    HaiVinto: string;
    HaVintoIlBot: string;
    AvetePareggiato: string;
    TuoTurno: string;
    TurnoDelBot: string;
    Lista: Record<string, { Titolo: string; Descrizione: string }>;
  };
  Manga: {
    Titolo: string;
    Descrizione: string;
    CercaPlaceholder: string;
    CategorieTitolo: string;
    SottocategorieTitolo: string;
    BottoneLeggi: string;
    Toolbar: {
      MangaDisponibili: string;
      CapitoliTotali: string;
    };
    Tabs: {
      Tutti: string;
      InCorso: string;
      Completati: string;
    };
    Categorie: {
      Ufficiali: string;
      Miciomania: string;
    };
    Sottocategorie: {
      Tutti: string;
      Preferiti: string;
      Leggendo: string;
    };
  };
  Classifica: {
    Titolo: string;
    Descrizione: string;
    Tabelle: {
      Giocatori: string;
      Squadre: string;
    };
    Tabs: {
      Giocatori: string;
      Squadre: string;
      Grafico: string;
    };
    Colonne: {
      Posizione: string;
      Nome: string;
      Squadra: string;
      Punti: string;
    };
  };
  Ruoli: {
    Titolo: string;
    Descrizione: string;
    NessunUtente: string;
    VisualizzaProfilo: string;
    ModificaRuolo: string;
    Modale: {
      Titolo: string;
      Sottotitolo: string;
      Form: {
        IdUtente: string;
        Ruolo: string;
        ErroreRuolo: string;
      };
    };
    Tabs: {
      PerRuolo: string;
      TuttiGliUtenti: string;
    };
    Colonne: {
      Id: string;
      Nome: string;
      Ruolo: string;
    };
  };
  Interazioni: {
    Titolo: string;
    Descrizione: string;
    ErroreCaricamento: string;
    NessunaInterazione: string;
    DataNonDisponibile: string;
    Colonne: {
      Id: string;
      Utente1: string;
      Utente2: string;
      Conteggio: string;
      UltimoInvio: string;
    };
  };
  Profilo: {
    AvatarAlt: string;
    OnlineAriaLabel: string;
    ProfiloVerificatoAriaLabel: string;
    ModificaProfilo: string;
    Interagisci: string;
    IscrittoDa: string;
    Post: string;
    Punti: string;
    NessunaFoto: string;
    NessunPost: string;
    PostCompariranno: string;
    FotoCompariranno: string;
    Modale: { Titolo: string; Sottotitolo: string };
    Tabs: { PostTesto: string; PostFoto: string };
    EditUser: {
      Tabs: {
        DatiUtente: string;
        Password: string;
      };
      Sezioni: {
        Account: string;
        Profilo: string;
        Social: string;
        Iscrizione: string;
      };
      Campi: {
        IdUtente: string;
        Nome: string;
        Email: string;
        Password: string;
        NewPassword: string;
        ConfermaPassword: string;
        Compleanno: string;
        Biografia: string;
        Piattaforma: string;
        LinkUsername: string;
        Squadra: string;
        Regione: string;
        Provincia: string;
        Punteggio: string;
      };
      Errori: {
        Nome: string;
        Email: string;
        Password: string;
        NewPassword: string;
        ConfermaPassword: string;
        Piattaforma: string;
        LinkUsername: string;
      };
    };
  };
  Login: {
    Titolo: string;
    Descrizione: string;
    NessunAccount: string;
    Registrati: string;
    AccessoOspite: string;
    Entra: string;
    Form: {
      Email: string;
      Password: string;
      ErroreEmail: string;
      ErrorePassword: string;
    };
  };
  Register: {
    Titolo: string;
    Descrizione: string;
    AccountEsistente: string;
    Accedi: string;
    AccessoOspite: string;
    Entra: string;
    Form: {
      Nickname: string;
      NomeCompleto: string;
      Email: string;
      Password: string;
      ErroreNickname: string;
      ErroreNomeCompleto: string;
      ErroreEmail: string;
      ErrorePassword: string;
    };
  };
}
