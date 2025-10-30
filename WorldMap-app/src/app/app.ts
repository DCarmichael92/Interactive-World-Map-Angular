import { Component } from '@angular/core';
import { World } from './world/world';
import { CountryLookup } from './services/country-lookup';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ World],   
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {

  constructor(private countryLookup: CountryLookup) { }

  getCountryDetails(event: any) {
    this.countryLookup.getCountryData(event.countryCode).subscribe((data) => {
      console.log(data);
    });
  }
}
