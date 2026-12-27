export function compareObjectCustom(obj1: any, obj2: any): boolean {
  if (!obj1 || !obj2) return false;
  else return !Object.keys(obj1).some((key) => obj1[key] !== obj2[key]);
}

export function formatDataCustom(date: Date): Date {
  date.setMilliseconds(0);
  return date;
}

export function boardEmpty<T>(row: number, col: number, emptyCell: T): T[][] {
  let board: T[][] = [];

  for (let i = 0; i < row; i++) {
    const row: T[] = [];

    for (let j = 0; j < col; j++) {
      row.push(structuredClone(emptyCell));
    }

    board.push(row);
  }

  return board;
}

export function drawCasualElement<T>(array: T[]): T | undefined {
  if (array.length === 0) return undefined;
  return array[Math.floor(Math.random() * array.length)];
}

export function deepMerge<T extends object>(
  defaults: T,
  options?: DeepPartial<T>,
): T {
  const result = { ...defaults };

  if (!options) return result;

  for (const key of Object.keys(options) as (keyof T)[]) {
    const defaultValue = defaults[key];
    const optionValue = options[key];

    if (optionValue === undefined) continue;

    if (
      defaultValue !== null &&
      optionValue !== null &&
      typeof defaultValue === 'object' &&
      typeof optionValue === 'object' &&
      !Array.isArray(defaultValue) &&
      !Array.isArray(optionValue)
    ) {
      result[key] = deepMerge(
        defaultValue as object,
        optionValue as DeepPartial<object>,
      ) as T[keyof T];
    } else {
      result[key] = optionValue as T[keyof T];
    }
  }

  return result;
}

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object
    ? T[P] extends readonly unknown[]
      ? T[P]
      : DeepPartial<T[P]>
    : T[P];
};
