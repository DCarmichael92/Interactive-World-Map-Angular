import { Component } from '@angular/core';
import { CountryLookup } from '../services/country-lookup';
import { NgIf, NgClass } from '@angular/common';

type CountryInfo = {
  name:string; capital:string; region:string; income:string;
  lending:string; adminRegion:string; 
};

@Component({
  selector: 'app-world',
  standalone: true,
  imports: [NgIf, NgClass],
  templateUrl: './world.html',
  styleUrls: ['./world.css']
})
export class World {

  selectedCode = ''; // highlighted country code
  selected: CountryInfo | null = null;

  constructor(private countryService: CountryLookup) {}

  selectCountry(code: string) {
    this.selectedCode = code.toUpperCase();
    this.selected = null;

    this.countryService.getCountryData(this.selectedCode).subscribe(data => {
      this.selected = data; // right columbn display
    });
  }
  }

