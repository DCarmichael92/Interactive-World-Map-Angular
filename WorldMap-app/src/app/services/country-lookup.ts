import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

export type CountryInfo = {
  name: string;
  capital: string;
  region: string;
  income: string;
  lending: string;
  adminRegion: string;
};

@Injectable({
  providedIn: 'root'
})
export class CountryLookup {
  constructor(private http: HttpClient) { }

  getCountryData(countryCode: string): Observable<any> {
    const url = `https://api.worldbank.org/v2/country/${countryCode.toUpperCase()}?format=json`;

    return this.http.get(url).pipe(
      map((response: any) => {
        const countryData = response[1][0];
        return {
          name: countryData.name,
          capital: countryData.capitalCity,
          region: countryData.region.value,
          income: countryData.incomeLevel.value,
          lending: countryData.lendingType.value,
          adminRegion: countryData.adminregion.value,
        };
      })
    );
  } 
  
}
