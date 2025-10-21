import { Component } from '@angular/core';

@Component({
  selector: 'app-world',
  standalone: true,
  imports: [],
  templateUrl: './world.html',
  styleUrls: ['./world.css']
})
export class World {

  selected: {
    name: string; capital: string; region: string; income: string;
    lending: string; coords: string;
  } | null = null;

  // Event handler (click)
  async onMapClick(event: MouseEvent) {
  const target = event.target;
  if (!(target instanceof SVGPathElement)) return;

  const countryCode = (target.id || '').toUpperCase();
  if (!countryCode) return;

  // Highlight selected country
  document.querySelectorAll('path.active').forEach(path => path.classList.remove('active'));
  target.classList.add('active');

  const url = `https://api.worldbank.org/v2/country/${countryCode}?format=json`;
  console.log('WB API URL:', url);

  try {
    const response = await fetch(url);
    const data = await response.json();

    const countryData = data[1][0];
    

    this.selected = {
      name: countryData.name,
      capital: countryData.capitalCity,
      region: countryData.region.value,
      income: countryData.incomeLevel.value,
      lending: countryData.lendingType.value,
      coords: countryData.latitude && data.longitude ? `${data.latitude}, ${data.longitude}` : 'N/A'
    };
  } catch (error) {
    console.error('Error fetching country data:', error);
    this.selected = null;
  }
}
}