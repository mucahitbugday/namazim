import {
  CalculationMethod,
  CalculationParameters,
  Coordinates,
  HighLatitudeRule,
  Madhab,
} from 'adhan';

const UMM_AL_QURA = ['SA', 'BH', 'YE', 'OM'];
const EGYPTIAN = [
  'EG',
  'LY',
  'SD',
  'SY',
  'LB',
  'IQ',
  'JO',
  'PS',
  'DZ',
  'TN',
  'MA',
];
const KARACHI = ['PK', 'IN', 'BD', 'AF'];
const SINGAPORE = ['SG', 'MY', 'ID'];
const NORTH_AMERICA = ['US', 'CA'];
/** İkindi vaktini Hanefi (2 gölge boyu) hesaplayan bölgeler */
const HANAFI = ['PK', 'IN', 'BD', 'AF', 'UZ', 'KZ', 'KG', 'TJ', 'TM'];

function baseMethod(countryCode: string): CalculationParameters {
  if (countryCode === 'TR') {
    return CalculationMethod.Turkey(); // Diyanet
  }
  if (countryCode === 'AE') {
    return CalculationMethod.Dubai();
  }
  if (countryCode === 'QA') {
    return CalculationMethod.Qatar();
  }
  if (countryCode === 'KW') {
    return CalculationMethod.Kuwait();
  }
  if (countryCode === 'IR') {
    return CalculationMethod.Tehran();
  }
  if (UMM_AL_QURA.includes(countryCode)) {
    return CalculationMethod.UmmAlQura();
  }
  if (EGYPTIAN.includes(countryCode)) {
    return CalculationMethod.Egyptian();
  }
  if (KARACHI.includes(countryCode)) {
    return CalculationMethod.Karachi();
  }
  if (SINGAPORE.includes(countryCode)) {
    return CalculationMethod.Singapore();
  }
  if (NORTH_AMERICA.includes(countryCode)) {
    return CalculationMethod.NorthAmerica();
  }
  return CalculationMethod.MuslimWorldLeague();
}

/** Ülkeye göre resmi/yaygın hesaplama yöntemi */
export function getCalculationParameters(
  countryCode: string,
  coordinates: Coordinates,
): CalculationParameters {
  const params = baseMethod(countryCode);
  if (HANAFI.includes(countryCode)) {
    params.madhab = Madhab.Hanafi;
  }
  // Kuzey Avrupa gibi yüksek enlemlerde yatsı/imsak hesaplanamayabilir
  params.highLatitudeRule = HighLatitudeRule.recommended(coordinates);
  return params;
}
