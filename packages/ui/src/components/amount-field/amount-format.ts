export type CurrencyInfo = {
  /** Narrow currency symbol, e.g. '₴'. */
  symbol: string;
  /** Where the locale puts the symbol relative to the number. */
  position: 'start' | 'end';
  /** Localised currency name, e.g. 'українська гривня'. */
  name: string;
};

const MAX_INTEGER_DIGITS = 13;

export function getFractionDigits(locale: string, currency: string): number {
  return (
    new Intl.NumberFormat(locale, { style: 'currency', currency }).resolvedOptions()
      .maximumFractionDigits ?? 2
  );
}

export function getCurrencyInfo(locale: string, currency: string): CurrencyInfo {
  const parts = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    currencyDisplay: 'narrowSymbol',
  }).formatToParts(1);
  const currencyIndex = parts.findIndex((part) => part.type === 'currency');
  const integerIndex = parts.findIndex((part) => part.type === 'integer');
  const symbol = parts[currencyIndex]?.value ?? currency;
  const name = new Intl.DisplayNames(locale, { type: 'currency' }).of(currency) ?? currency;

  return { symbol, position: currencyIndex < integerIndex ? 'start' : 'end', name };
}

export function formatMinor(
  minor: number,
  locale: string,
  digits: number,
  { grouping }: { grouping: boolean },
): string {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    useGrouping: grouping,
  }).format(minor / 10 ** digits);
}

/**
 * Parses user text into integer minor units without float multiplication.
 * Returns `null` for empty input, `'invalid'` for text that is not an amount.
 */
export function parseToMinor(
  text: string,
  digits: number,
  allowNegative: boolean,
): number | null | 'invalid' {
  let rest = text.replace(/\s/g, '').replace(/−/g, '-');
  let negative = false;
  if (rest.startsWith('-')) {
    if (!allowNegative) {
      return 'invalid';
    }
    negative = true;
    rest = rest.slice(1);
  }
  if (rest === '') {
    return null;
  }
  if (!/^[\d.,]+$/.test(rest)) {
    return 'invalid';
  }

  const commas = rest.split(',').length - 1;
  const dots = rest.split('.').length - 1;
  let separator: ',' | '.' | null = null;
  if (commas > 0 && dots > 0) {
    separator = rest.lastIndexOf(',') > rest.lastIndexOf('.') ? ',' : '.';
  } else if (commas === 1) {
    separator = ',';
  } else if (dots === 1) {
    separator = '.';
  }

  let integerText = rest;
  let fractionText = '';
  if (separator !== null) {
    const index = rest.lastIndexOf(separator);
    integerText = rest.slice(0, index);
    fractionText = rest.slice(index + 1);
  }
  integerText = integerText.replace(/[.,]/g, '');
  if (/[.,]/.test(fractionText)) {
    return 'invalid';
  }
  if (integerText === '' && fractionText === '') {
    return 'invalid';
  }
  if (fractionText.length > digits || integerText.length > MAX_INTEGER_DIGITS) {
    return 'invalid';
  }

  const integerPart = integerText === '' ? 0 : Number(integerText);
  const fractionPart = fractionText === '' ? 0 : Number(fractionText.padEnd(digits, '0'));
  const minor = integerPart * 10 ** digits + fractionPart;
  if (!Number.isSafeInteger(minor)) {
    return 'invalid';
  }

  return negative && minor !== 0 ? -minor : minor;
}
