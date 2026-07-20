import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Country, RESTCountry } from '../interfaces/rest-countries';
import { catchError, delay, map, Observable, throwError } from 'rxjs';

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

    return this.http.get<RESTCountry>(`${API_URL}/countries/v5/capitals?q=${query}`, {
      headers
    }).pipe(
      map(response => response.data.objects)
    );
  }

  searchByCountry(query: string){
    query = query.toLowerCase();
    const headers = {
      Authorization: `Bearer ${API_KEY}`,
    }

    return this.http.get<RESTCountry>(`${API_URL}/countries/v5/names.common?q=${query}`, {
      headers
    }).pipe(
      map(response => response.data.objects),
      delay(1500)
    );
  }

    searchCountryByAlphaCode(query: string){
    query = query.toLowerCase();
    const headers = {
      Authorization: `Bearer ${API_KEY}`,
    }

    return this.http.get<RESTCountry>(`${API_URL}/countries/v5/codes.alpha_2?q=${query}`, {
      headers
    }).pipe(
      map(response => response.data.objects),
      map(countries => countries.at(0)),
      catchError((error) => {
        return throwError(() => new Error(`No se pudo obtener paises con ese código: ${error.message}`));
      } )
    );
  }
}
