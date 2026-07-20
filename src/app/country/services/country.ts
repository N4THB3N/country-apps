import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Country, RESTCountry } from '../interfaces/rest-countries';
import { catchError, delay, map, Observable, of, tap, throwError } from 'rxjs';
import { Region } from '../interfaces/region';

const API_URL = environment.apiCountryUrl;
const API_KEY = environment.apiKey;

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  private http = inject(HttpClient);
  private queryCacheCapital = new Map<string, Country[]>();
  private queryCacheCountry = new Map<string, Country[]>();
  private queryCacheRegion = new Map<string, Country[]>();



  searchByCapital(query: string): Observable<Country[]> {
    query = query.toLowerCase();

    if(this.queryCacheCapital.has(query)){
      return of(this.queryCacheCapital.get(query) ?? []);
    }

    const headers = {
      Authorization: `Bearer ${API_KEY}`,
    }

    console.log(`Llegando al servidor por ${query}`);

    return this.http.get<RESTCountry>(`${API_URL}/countries/v5/capitals?q=${query}`, {
      headers
    }).pipe(
      map(response => response.data.objects),
      tap(countries => this.queryCacheCapital.set(query, countries)),
      catchError((error) => {
        console.log('Error fetching: ', error);
        return throwError(() => new Error(`No se pudo obtener paises con esa capital: ${query}`));
      })
    );
  }

  searchByCountry(query: string){
    query = query.toLowerCase();

    if(this.queryCacheCountry.has(query)){
      return of(this.queryCacheCountry.get(query) ?? []);
    }

    console.log(`Llegando al servidor por ${query}`);

    const headers = {
      Authorization: `Bearer ${API_KEY}`,
    }

    return this.http.get<RESTCountry>(`${API_URL}/countries/v5/names.common?q=${query}`, {
      headers
    }).pipe(
      map(response => response.data.objects),
      tap(countries => this.queryCacheCountry.set(query, countries)),
      catchError((error) => {
        console.log('Error fetching: ', error);
        return throwError(() => new Error(`No se pudo obtener paises con ese nombre: ${query}`));
      }),
      delay(1500)
    );
  }

  searchByRegion(query: string): Observable<Country[]>{
    console.log(query);
    if(this.queryCacheRegion.has(query)){
      return of(this.queryCacheRegion.get(query) ?? []);
    }

    const headers = {
      Authorization: `Bearer ${API_KEY}`,
    }

    console.log(`Llegando al servidor por ${query}`);

    return this.http.get<RESTCountry>(`${API_URL}/countries/v5?region=${query}`, {
      headers
    }).pipe(
      map(response => response.data.objects),
      tap(countries => this.queryCacheRegion.set(query, countries)),
      catchError((error) => {
        console.log('Error fetching: ', error);
        return throwError(() => new Error(`No se pudo obtener paises con ese nombre: ${query}`));
      })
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
