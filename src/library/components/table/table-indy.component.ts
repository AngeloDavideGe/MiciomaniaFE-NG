import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  model,
  output,
  signal,
  TemplateRef,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { debounceTimeoutCustom } from '../../functions/debounce.function';
import { getIconSafe, IconFunction } from '../../functions/icons.function';
import { GetFiltriCustom } from '../../functions/pagination.function';
import { DATA_ICONS } from '../../icons/data-icons.constant';
import { INTERFACE_ICONS } from '../../icons/interface-icons.constant';
import { NAVIGATION_ICONS } from '../../icons/navigation-icons.constant';
import { STATUS_ICONS } from '../../icons/status-icons.constant';
import {
  DataTableHttp,
  FiltriInterface,
  RaggioPage,
  TipoPaginazione,
} from '../../interfaces/pagination.interface';
import {
  AzioniTabella,
  ChangePageHttp,
  OrdinamentoHttp,
  RecordColonne,
} from '../../interfaces/table.interface';
import { CapitalizeFirstLetterPipe } from '../../pipes/capitalize.pipe';
import { PaginazioneIndyComponent } from '../pagination/pagination-indy.component';
import { SpinnerIndyComponent } from '../spinner/spinner-indy.component';

@Component({
  selector: 'app-table-indy',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule,
    CapitalizeFirstLetterPipe,
    PaginazioneIndyComponent,
    SpinnerIndyComponent,
    NgTemplateOutlet,
  ],
  templateUrl: './table-indy.component.html',
  styleUrl: './table-indy.component.scss',
})
export class TabellaIndyComponent<T> {
  private readonly sanitizer = inject(DomSanitizer);
  public readonly tableIcon: SafeHtml = getIconSafe(DATA_ICONS.table, {
    stroke: 'currentColor',
    size: '1.4rem',
  });
  public readonly listIcon: SafeHtml = getIconSafe(DATA_ICONS.list, {
    stroke: 'currentColor',
    size: '0.75rem',
  });
  public readonly searchIcon: SafeHtml = getIconSafe(INTERFACE_ICONS.search, {
    stroke: 'currentColor',
    size: '0.9rem',
  });
  public readonly clearIcon: SafeHtml = getIconSafe(STATUS_ICONS.xCircle, {
    stroke: 'currentColor',
    size: '1.1rem',
  });
  public readonly sortAscendingIcon: SafeHtml = getIconSafe(
    NAVIGATION_ICONS.arrowUp,
    { stroke: 'currentColor', size: '0.7rem' },
  );
  public readonly sortDescendingIcon: SafeHtml = getIconSafe(
    NAVIGATION_ICONS.arrowDown,
    { stroke: 'currentColor', size: '0.7rem' },
  );
  public readonly sortBothIcon: SafeHtml = getIconSafe(
    NAVIGATION_ICONS.arrowUpDown,
    { stroke: 'currentColor', size: '0.7rem' },
  );
  public readonly chevronUpIcon: SafeHtml = getIconSafe(
    NAVIGATION_ICONS.chevronUp,
    { stroke: 'currentColor', size: '0.85rem' },
  );
  public readonly chevronDownIcon: SafeHtml = getIconSafe(
    NAVIGATION_ICONS.chevronDown,
    { stroke: 'currentColor', size: '0.85rem' },
  );
  public readonly emptyIcon: SafeHtml = getIconSafe(DATA_ICONS.inbox, {
    stroke: 'currentColor',
    size: '3rem',
  });

  public elemTable = input<T[]>([]);
  public dataTableHttp = input<DataTableHttp<T> | null>(null);
  public noElement = input<string>('Nessun Elemento');
  public titoloTabella = input<string>('');
  public titoloColAzioni = input<string>('Azioni');
  public azioni = input<AzioniTabella<T>[]>([]);
  public tipoPaginazione = input<TipoPaginazione>('multiplo');
  public arrayElemForPage = input<number[]>([1, 5, 10, 20]);
  public recordBadge = input<Record<string, string>>({});
  public trackByKey = input<keyof T>('id' as keyof T);
  public templateTableCustom = input<TemplateRef<any> | null>(null);
  public keyPrimary = input<keyof T | null>(null);

  public elemForPage = model<number>(20);
  public colonne = model<Partial<RecordColonne<T>>>({});

  public changeElements = output<ChangePageHttp>();

  public getIconSafe(iconFunction: IconFunction): SafeHtml {
    let icon = getIconSafe(iconFunction, undefined, this.sanitizer);
    return icon;
  }

  public keyofElem: Array<keyof T> = [];
  public searchQuery = signal<string>('');
  private debounceQuery = signal<string>('');
  public ordinaElem = signal<OrdinamentoHttp<T>>(null);
  public filtri: FiltriInterface<T> = {} as FiltriInterface<T>;
  public filtroDefault: boolean = true;
  public raggiPage: RaggioPage[] = this.getRaggiPage();
  public expandedRow = signal<any>(null);

  public ordinaColonna: Function = debounceTimeoutCustom((key: keyof T) => {
    if (!this.colonne()[key]!.sortCol) return;

    if (this.ordinaElem()?.key !== key) {
      this.ordinaElem.set({
        key: key,
        order: 'desc',
      });
    } else {
      let newOrder: 'desc' | 'cresc' | undefined = this.ordinaElem()?.order;

      if (newOrder === 'desc') {
        newOrder = 'cresc';
      } else if (newOrder === 'cresc') {
        newOrder = undefined;
      } else {
        newOrder = 'desc';
      }

      if (newOrder) {
        this.ordinaElem.set({
          key: key,
          order: newOrder,
        });
      } else {
        this.ordinaElem.set(null);
      }
    }
  }, true);

  constructor() {
    const debounced: Function = debounceTimeoutCustom((value: string) => {
      this.debounceQuery.set(value);
      this.filtri.currentPage.set(this.filtri.totalPage() > 0 ? 1 : 0);
    });

    const debouncedHttp: Function = debounceTimeoutCustom((changePageHttp) => {
      this.changeElements.emit(changePageHttp);
    }, true);

    effect(() => debounced(this.searchQuery()));

    effect(() => {
      const search: string = this.searchQuery();
      const order: OrdinamentoHttp<T> = this.ordinaElem();
      const elemForPage: number = this.elemForPage();
      const currentPage: number = this.filtri.currentPage();

      const changePageHttp: ChangePageHttp = {
        page: currentPage,
        elemForPage: elemForPage,
        order: order ? order.order : null,
        orderKey: order ? (order.key as string) : null,
        search: search ? search : null,
      };

      debouncedHttp(changePageHttp);
    });
  }

  ngOnInit(): void {
    this.keyofElem = Object.keys(this.colonne()) as (keyof T)[];

    this.colonne.set(
      this.keyofElem.reduce((acc: Partial<RecordColonne<T>>, key: keyof T) => {
        acc[key] = {
          ...this.colonne()[key],
          formatCell:
            this.colonne()[key]!.formatCell ||
            ((value: T[keyof T]) => String(value)),
        };
        return acc;
      }, {}),
    );

    this.filtroDefault = this.keyofElem.every(
      (key: keyof T) => !this.colonne()[key]!.filtro,
    );

    if (this.dataTableHttp()) {
      this.filtri = GetFiltriCustom<T>({
        elemTable: this.dataTableHttp()!.elems,
        elemForPage: this.elemForPage,
        totalElemHttp: this.dataTableHttp()!.totalElems,
      });
    } else {
      this.filtri = GetFiltriCustom<T>({
        elemTable: this.elemTable,
        elemForPage: this.elemForPage,
        ordinaElem: this.ordinaElem,
        tipoSelect: this.filtroDefault ? 'some' : 'every',
        select: this.keyofElem.map((x: keyof T) => ({
          key: x,
          query: this.colonne()[x]!.filtro || this.debounceQuery,
        })),
      });
    }
  }

  public trackByFn(index: number, item: T): T[keyof T] | number {
    const keyValue: T[keyof T] = item[this.trackByKey()];
    return keyValue || index;
  }

  private getRaggiPage(): RaggioPage[] {
    return [
      { width: 576, raggio: 1 },
      { width: 768, raggio: 2 },
      { width: 992, raggio: 3 },
      { width: 1200, raggio: 4 },
      { width: Infinity, raggio: 5 },
    ];
  }

  public toggleExpandedRow(key: any): void {
    this.expandedRow.update((x: any) => {
      if (x == key) return null;
      else return key;
    });
  }
}
