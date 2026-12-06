export interface ValuteItem {
  CharCode: string;
  Nominal: number;
  Name: string;
  Value: number;
}

export type ValuteDict = Record<string, ValuteItem>;

/**
 * Добавляет российский рубль в общий словарь валют из ответа ЦБ РФ
 */
export function normalizeValutes(valutes: ValuteDict): ValuteDict {
  return {
    RUB: {
      CharCode: 'RUB',
      Nominal: 1,
      Name: 'Российский рубль',
      Value: 1,
    },
    ...valutes,
  };
}

/**
 * Переводит сумму из одной валюты в другую через рубль
 */
export function convertCurrency(
  amount: number,
  fromCode: string,
  toCode: string,
  valutes: ValuteDict
): number {
  if (!amount || amount <= 0) return 0;
  if (fromCode === toCode) return amount;

  const from = valutes[fromCode];
  const to = valutes[toCode];

  if (!from || !to) {
    throw new Error(`Валюта ${fromCode} или ${toCode} не найдена`);
  }

  // Стоимость 1 единицы каждой валюты в рублях
  const fromRateInRub = from.Value / from.Nominal;
  const toRateInRub = to.Value / to.Nominal;

  // Кросс-конвертация
  const result = (amount * fromRateInRub) / toRateInRub;

  return Number(result.toFixed(2));
}