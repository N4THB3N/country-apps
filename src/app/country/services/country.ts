import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { RESTCountry } from '../interfaces/rest-countries';


const API_URL = environment.apiCountryUrl;
const API_KEY = environment.apiKey;

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  private http = inject(HttpClient);

  searchByCapital(query: string){
    query = query.toLowerCase();

    const headers = {
      Authorization: `Bearer ${API_KEY}`,
    }

    return this.http.get<RESTCountry[]>(`${API_URL}/countries/v5/capitals?q=${query}`, {
      headers
    });
  }
}
