import { cities } from "@/lib/cities";
import { otherCountries } from "./countries";

const uk = "United Kingdom";
const us = "United States";
const uae = "United Arab Emirates";
const markets = [uk, us, uae, ...otherCountries];

const normalise = (text: string) => text.toLowerCase().normalize("NFD")
  .replace(/[\u0300-\u036f.'’]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
type Area = { city: string; country: string; keys: string[] };
const areas: Area[] = [];
function add(city: string, country: string, aliases: string[] = []) {
  areas.push({ city, country, keys: [city, ...aliases].map(normalise) });
}

const aliases = new Map<string, string[]>([
  [uk, ["UK", "Great Britain", "England", "Scotland", "Wales", "Northern Ireland"]],
  [us, ["US", "USA", "United States of America"]],
  [uae, ["UAE", "الإمارات العربية المتحدة"]],
  ["Pakistan", ["PK", "پاکستان"]],
]);
for (const name of markets) add(name, name, aliases.get(name));
const countryNames = new Map(areas.flatMap(a => a.keys.map(key => [key, a.country] as const)));
const knownCountries = new Set(markets);

// Resolve city + state before a country suffix, e.g. Atlanta, Georgia.
const states: Record<string, string> = {
  AZ: "Arizona", CA: "California", CO: "Colorado", DC: "District of Columbia",
  FL: "Florida", GA: "Georgia", IL: "Illinois", IN: "Indiana", KY: "Kentucky",
  LA: "Louisiana", MA: "Massachusetts", MD: "Maryland", MI: "Michigan", MN: "Minnesota",
  MO: "Missouri", NC: "North Carolina", NE: "Nebraska", NM: "New Mexico", NV: "Nevada",
  NY: "New York", OH: "Ohio", OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania",
  TN: "Tennessee", TX: "Texas", VA: "Virginia", WA: "Washington", WI: "Wisconsin",
};
for (const { name, country, region } of cities) {
  const keys = region ? [name + " " + region] : [];
  if (region && states[region]) keys.push(name + " " + states[region]);
  if (name === "New York") keys.push("NYC", "New York City");
  if (name === "Hull") keys.push("Kingston upon Hull");
  add(name, country === "UK" ? uk : us, keys);
}
for (const city of ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Fujairah", "Ras Al Khaimah", "Umm Al Quwain", "Al Ain"]) add(city, uae);
for (const city of ["Toronto", "Vancouver", "Montréal", "Calgary", "Ottawa"]) add(city, "Canada");
for (const city of ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Narowal", "Faisalabad", "Peshawar", "Sialkot", "Gujranwala", "Quetta", "Multan"]) add(city, "Pakistan");
add("لاہور", "Pakistan");
add("نارووال", "Pakistan");
add("Paris", "France");
add("Berlin", "Germany");
add("دبي", uae);
add("أبوظبي", uae);

// Keep the site's primary market first and surface alternatives in the same field.
add("London", "Canada", ["London ON", "London Ontario"]);
add("Manchester", us, ["Manchester NH", "Manchester New Hampshire"]);
add("Birmingham", us, ["Birmingham AL", "Birmingham Alabama"]);
add("Cambridge", us, ["Cambridge MA", "Cambridge Massachusetts"]);
add("Newcastle", "Australia", ["Newcastle NSW"]);

const exact = new Map<string, Set<string>>();
for (const area of areas) {
  for (const key of area.keys) {
    if (!exact.has(key)) exact.set(key, new Set());
    exact.get(key)!.add(area.country);
  }
}
export const ambiguousArea = (city: string) => (exact.get(normalise(city))?.size ?? 0) > 1;

function explicitCountry(key: string) {
  // Permit a district or a city followed by an explicit country, with or without a comma.
  let suffix = key;
  while (suffix) {
    const country = countryNames.get(suffix);
    if (country) return country;
    const split = suffix.indexOf(" ");
    if (split < 0) break;
    suffix = suffix.slice(split + 1);
  }
}

export function inferCountry(city: string) {
  const key = normalise(city);
  const matches = exact.get(key);
  if (matches) return matches.size === 1 ? [...matches][0] : "";
  return explicitCountry(key) ?? "";
}

export function areaSuggestions(city: string) {
  const key = normalise(city);
  if (key.length < 2) return [];
  return areas.filter(area => area.keys.some(k => k.startsWith(key)))
    .sort((a, b) => Number(b.keys.includes(key)) - Number(a.keys.includes(key)))
    .slice(0, 3);
}

export function displayArea(city: string, country: string) {
  const value = city.trim();
  if (!value) return country;
  const key = normalise(value);
  if (!country || explicitCountry(key) === country) return value;
  return value + ", " + country;
}

export function validArea(city: string, country: string) {
  // Free-form service areas are welcome. The local place index is not a required list.
  if (city.length > 80 || !/\p{L}/u.test(city) || /[:@\\<>\r\n]|www\.|\.[\p{L}]{2,}\b|(.)\1{5,}/iu.test(city)) return false;
  if (country && !knownCountries.has(country)) return false;
  const key = normalise(city);
  if (key === "another country") return false;
  const matches = exact.get(key);
  if (matches) return matches.has(country);
  const explicit = explicitCountry(key);
  return !explicit || explicit === country;
}
