import { Component } from '@angular/core';
import { CountryLookup, CountryInfo } from '../services/country-lookup';
import { NgIf } from '@angular/common';
import { SvgCountrySelect } from './svg-country-select';



@Component({
  selector: 'app-world',
  standalone: true,
  imports: [SvgCountrySelect, NgIf],
  templateUrl: './world.html',
  styleUrls: ['./world.css']
})
export class World {

  selectedCode = ''; // highlighted country code
  countryInfo: CountryInfo | null = null;
  loading = false;

  constructor(private countryService: CountryLookup) {}

  selectCountry(is02: string) {
    this.selectedCode = is02;
    this.loading = true;
    this.countryInfo = null;

    this.countryService.getCountryData(is02).subscribe(info => {
      this.countryInfo = info;
      this.loading = false;
    });
  }
  }

