import { Country, RESTCountry } from "../interfaces/rest-countries";

export class CountryMapper{
  //static RestCountry => Country
  static mapRestCountryToCountry(country: Country){
    return {
      uuid: country.uuid,
      flagUrl: country.flag.url_svg,
      flagEmoji: country.flag.emoji,
      nameCommon: country.names.common,
      capitalName: country.capitals[0]?.name || '',
      population: country.population
    }
  }

  static mapRestCountryArrayToCountryArray(restCountries: Country[]){
    return restCountries.map(this.mapRestCountryToCountry);
  }
}
