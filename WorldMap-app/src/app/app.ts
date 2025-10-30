import { Component } from '@angular/core';
import { World } from './world/world';
import { CountryLookup } from './services/country-lookup';
import { provideRouter, RouterOutlet } from '@angular/router';
import { routes } from './app.routes';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template:  `<router-outlet></router-outlet>`
})
export class AppComponent {

  constructor(private countryLookup: CountryLookup) { }

  getCountryDetails(event: any) {
    this.countryLookup.getCountryData(event.countryCode).subscribe((data) => {
      console.log(data);
    });
  }
}
