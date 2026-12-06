'use client';

import { useState, useEffect, useMemo } from 'react';

interface ValuteItem {
  CharCode: string;
  Nominal: number;
  Name: string;
  Value: number;
}

export default function RubToCurrencyConverter() {
  const [valutes, setValutes] = useState<Record<string, ValuteItem>>({});
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [rubAmount, setRubAmount] = useState<string>('1000');
  const [selectedCode, setSelectedCode] = useState<string>('USD');

  useEffect(() => {
    let isMounted = true;

    async function fetchRates() {
      try {
        const res = await fetch('https://www.cbr-xml-daily.ru/daily_json.js');
        if (!res.ok) throw new Error('Не удалось загрузить курсы');
        
        const data = await res.json();
        
        if (isMounted) {
          setValutes(data.Valute);
          setIsLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'Ошибка сети');
          setIsLoading(false);
        }
      }
    }

    fetchRates();

    return () => {
      isMounted = false;
    };
  }, []);

  const ratesMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const key in valutes) {
      const item = valutes[key];
      map[item.CharCode] = item.Value / item.Nominal;
    }
    return map;
  }, [valutes]);

  const currencyList = useMemo(() => Object.values(valutes), [valutes]);

  const numericRub = parseFloat(rubAmount) || 0;
  const currentRate = ratesMap[selectedCode];
  const convertedResult = currentRate ? (numericRub / currentRate).toFixed(2) : '0.00';

  if (isLoading) return <div>Загрузка курсов ЦБ РФ...</div>;
  if (error) return <div>Ошибка: {error}</div>;

  return (
    <div>
      <h2>Конвертер из рублей</h2>

      <div>
        <label htmlFor="rub-input">Сумма в рублях (RUB):</label>
        <input
          id="rub-input"
          type="number"
          min="0"
          value={rubAmount}
          onChange={(e) => setRubAmount(e.target.value)}
          placeholder="Введите сумму в ₽"
        />
      </div>

      <div>
        <label htmlFor="currency-select">Перевести в валюту:</label>
        <select
          id="currency-select"
          value={selectedCode}
          onChange={(e) => setSelectedCode(e.target.value)}
        >
          {currencyList.map((valute) => (
            <option key={valute.CharCode} value={valute.CharCode}>
              {valute.CharCode} — {valute.Name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p>Вы получите: {convertedResult} {selectedCode}</p>
        {currentRate && (
          <small>
            Курс: 1 {selectedCode} = {currentRate.toFixed(4)} ₽
          </small>
        )}
      </div>
    </div>
  );
}
