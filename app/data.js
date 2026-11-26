// Japan in Numbers — published statistics for Japan, 2015-2024.
// Sources: Statistics Bureau of Japan (population, labour force), Cabinet
// Office (national accounts), Ministry of Health, Labour and Welfare
// (vital statistics, wages), Ministry of Finance (trade), IMF (GDP per
// capita, government debt). Figures are annual averages or 1 October
// estimates as labelled; prefecture figures are rounded estimates and
// their total may differ slightly from the national estimate.

export const COUNTRY = 'Japan';
export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Population, 1 October estimates, millions (Statistics Bureau).
export const POPULATION = [127.09, 126.93, 126.71, 126.44, 126.17, 125.71, 125.5, 124.95, 124.35, 123.97];

// Births and deaths, thousands (MHLW vital statistics).
export const BIRTHS = [1006, 977, 946, 918, 865, 841, 812, 771, 727, 721];
export const DEATHS = [1294, 1308, 1341, 1362, 1381, 1373, 1439, 1569, 1591, 1619];

// Age structure, 2024 (Statistics Bureau): millions and share of population.
export const AGE_2024 = [
  { group: '0-14 years', value: 14.17, share: 11.4 },
  { group: '15-64 years', value: 73.55, share: 59.3 },
  { group: '65+ years', value: 36.24, share: 29.3 },
];

// Nominal GDP, trillion yen (Cabinet Office, calendar year).
export const GDP_NOMINAL = [532.0, 535.5, 545.9, 552.6, 557.3, 539.1, 553.6, 561.5, 593.8, 607.3];

// Real GDP growth, percent year on year (Cabinet Office).
export const GDP_REAL_GROWTH = [1.6, 0.8, 1.7, 0.6, -0.4, -4.2, 2.6, 1.1, 1.7, -0.1];

// Trade, trillion yen (Ministry of Finance, customs basis).
export const EXPORTS = [75.6, 70.0, 78.3, 81.5, 76.9, 68.4, 83.1, 98.2, 100.9, 107.9];
export const IMPORTS = [78.4, 66.0, 75.4, 82.7, 78.6, 68.0, 84.8, 118.2, 110.2, 112.5];

// General government gross debt, percent of GDP (IMF).
export const GOV_DEBT = [232, 236, 236, 237, 236, 256, 255, 255, 252, 251];

// Unemployment rate, percent, annual average (Statistics Bureau).
export const UNEMPLOYMENT = [3.4, 3.1, 2.8, 2.4, 2.4, 2.8, 2.8, 2.6, 2.6, 2.5];

// Employed persons, millions, annual average (Statistics Bureau).
export const EMPLOYED = [63.76, 64.4, 65.3, 66.64, 67.06, 66.48, 66.67, 67.06, 67.47, 67.94];

// Effective job openings-to-applicants ratio (MHLW).
export const JOB_RATIO = [1.2, 1.36, 1.5, 1.61, 1.6, 1.18, 1.13, 1.28, 1.31, 1.25];

// Consumer prices, percent year on year (Statistics Bureau).
export const CPI_ALL = [0.8, -0.1, 0.5, 1.0, 0.5, 0.0, -0.2, 2.5, 3.3, 2.7];
export const CPI_CORE = [1.0, 0.6, 0.5, 0.9, 0.6, -0.2, -0.1, 2.1, 3.1, 2.7];

// Top export destinations, 2024, share of exports in percent (Ministry of Finance).
export const EXPORT_DESTINATIONS = [
  { name: 'United States', share: 20.0 },
  { name: 'China', share: 17.6 },
  { name: 'South Korea', share: 7.1 },
  { name: 'Taiwan', share: 6.0 },
  { name: 'Hong Kong', share: 4.3 },
  { name: 'Thailand', share: 3.9 },
  { name: 'Singapore', share: 3.0 },
  { name: 'Vietnam', share: 2.5 },
  { name: 'Germany', share: 2.5 },
  { name: 'Australia', share: 2.2 },
];

// All 47 prefectures: 2024 population estimate (millions), area (km2) and region.
// Density is computed from these two in the app.
export const PREFECTURES = [
  { name: 'Tokyo', pop: 14.18, area: 2194, region: 'Kanto' },
  { name: 'Kanagawa', pop: 9.24, area: 2416, region: 'Kanto' },
  { name: 'Osaka', pop: 8.77, area: 1905, region: 'Kansai' },
  { name: 'Aichi', pop: 7.47, area: 5173, region: 'Chubu' },
  { name: 'Saitama', pop: 7.34, area: 3798, region: 'Kanto' },
  { name: 'Chiba', pop: 6.28, area: 5157, region: 'Kanto' },
  { name: 'Hyogo', pop: 5.38, area: 8401, region: 'Kansai' },
  { name: 'Hokkaido', pop: 5.1, area: 83424, region: 'Hokkaido' },
  { name: 'Fukuoka', pop: 5.1, area: 4986, region: 'Kyushu' },
  { name: 'Shizuoka', pop: 3.55, area: 7777, region: 'Chubu' },
  { name: 'Ibaraki', pop: 2.85, area: 6097, region: 'Kanto' },
  { name: 'Miyagi', pop: 2.26, area: 7282, region: 'Tohoku' },
  { name: 'Niigata', pop: 2.11, area: 12584, region: 'Chubu' },
  { name: 'Kyoto', pop: 2.54, area: 4612, region: 'Kansai' },
  { name: 'Hiroshima', pop: 2.73, area: 8479, region: 'Chugoku' },
  { name: 'Nagano', pop: 2.02, area: 13562, region: 'Chubu' },
  { name: 'Gifu', pop: 1.96, area: 10621, region: 'Chubu' },
  { name: 'Gunma', pop: 1.91, area: 6362, region: 'Kanto' },
  { name: 'Tochigi', pop: 1.91, area: 6408, region: 'Kanto' },
  { name: 'Okayama', pop: 1.85, area: 7115, region: 'Chugoku' },
  { name: 'Fukushima', pop: 1.78, area: 13784, region: 'Tohoku' },
  { name: 'Mie', pop: 1.72, area: 5775, region: 'Kansai' },
  { name: 'Kumamoto', pop: 1.7, area: 7409, region: 'Kyushu' },
  { name: 'Kagoshima', pop: 1.56, area: 9187, region: 'Kyushu' },
  { name: 'Okinawa', pop: 1.47, area: 2281, region: 'Kyushu' },
  { name: 'Shiga', pop: 1.41, area: 4017, region: 'Kansai' },
  { name: 'Yamaguchi', pop: 1.29, area: 6112, region: 'Chugoku' },
  { name: 'Ehime', pop: 1.29, area: 5676, region: 'Shikoku' },
  { name: 'Nagasaki', pop: 1.25, area: 4131, region: 'Kyushu' },
  { name: 'Aomori', pop: 1.18, area: 9646, region: 'Tohoku' },
  { name: 'Nara', pop: 1.29, area: 3691, region: 'Kansai' },
  { name: 'Iwate', pop: 1.16, area: 15275, region: 'Tohoku' },
  { name: 'Ishikawa', pop: 1.1, area: 4186, region: 'Chubu' },
  { name: 'Oita', pop: 1.09, area: 6341, region: 'Kyushu' },
  { name: 'Miyazaki', pop: 1.05, area: 7735, region: 'Kyushu' },
  { name: 'Yamagata', pop: 1.02, area: 9323, region: 'Tohoku' },
  { name: 'Toyama', pop: 1.0, area: 4248, region: 'Chubu' },
  { name: 'Akita', pop: 0.92, area: 11638, region: 'Tohoku' },
  { name: 'Kagawa', pop: 0.92, area: 1877, region: 'Shikoku' },
  { name: 'Wakayama', pop: 0.89, area: 4725, region: 'Kansai' },
  { name: 'Saga', pop: 0.79, area: 2441, region: 'Kyushu' },
  { name: 'Yamanashi', pop: 0.8, area: 4465, region: 'Chubu' },
  { name: 'Fukui', pop: 0.75, area: 4190, region: 'Chubu' },
  { name: 'Tokushima', pop: 0.69, area: 4147, region: 'Shikoku' },
  { name: 'Kochi', pop: 0.66, area: 7104, region: 'Shikoku' },
  { name: 'Shimane', pop: 0.65, area: 6708, region: 'Chugoku' },
  { name: 'Tottori', pop: 0.54, area: 3507, region: 'Chugoku' },
];

export const REGIONS = ['All', 'Hokkaido', 'Tohoku', 'Kanto', 'Chubu', 'Kansai', 'Chugoku', 'Shikoku', 'Kyushu'];

// Headline key figures for 2024.
export const KEY_FIGURES_2024 = [
  { label: 'Population', value: '124.0m', note: '1 Oct 2024 estimate, down 0.7m on 2023' },
  { label: 'Nominal GDP', value: '¥607.3tr', note: 'US$4.03tr, 4th largest economy (IMF)' },
  { label: 'GDP per capita', value: 'US$32,500', note: 'Nominal, IMF 2024' },
  { label: 'Unemployment', value: '2.5%', note: 'Annual average, 2024' },
  { label: 'CPI inflation', value: '2.7%', note: 'All items, year on year, 2024' },
  { label: 'Life expectancy', value: '84.0 yrs', note: '2023: men 81.1, women 87.1' },
  { label: 'Total fertility', value: '1.20', note: '2024, record low; 721,000 births' },
  { label: 'Govt debt', value: '251% GDP', note: 'General government gross debt, IMF' },
];

export function valueAt(series, year) {
  const i = YEARS.indexOf(year);
  return i === -1 ? null : series[i];
}

export function changeSince(series, year, yearsBack) {
  const now = valueAt(series, year);
  const then = valueAt(series, year - yearsBack);
  if (now === null || then === null || then === 0) return null;
  return ((now - then) / Math.abs(then)) * 100;
}
