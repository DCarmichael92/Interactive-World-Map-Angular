import { Component } from '@angular/core';
import { AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-world',
  imports: [],
  templateUrl: './world.html',
  styleUrl: './world.css'
})
export class World implements AfterViewInit{

  ngAfterViewInit(): void {
    // Logic to run after the view initializes
    const map = document.getElementById('worldMap') as SVGSVGElement | null;
    if (!map) return;
    
    // Add clidk Listener to each country path
    const paths = map.querySelectorAll<SVGPathElement>('path[id]');
    paths.forEach(p => p.addEventListener('click', (e) => this.onCountryClick(e)));
  }

  private async onCountryClick(e: Event) {
    const path = e.currentTarget as SVGPathElement;
    const iso2 = (path.id || '').toUpperCase();

    // highligt the selected country
    document.querySelectorAll('path.active').forEach(p => p.classList.remove('active'));
    path.classList.add('active');

    // DOM ref for facts
    const nameEl = document.getElementById('c-name')!;
    const capitalEl= document.getElementById('c-capital')!;
    const regionEl= document.getElementById('c-region')!;
    const incomeEl= document.getElementById('c-income')!;
    const lendingEl= document.getElementById('c-lending')!;
    const coordsEl= document.getElementById('c-coords')!;
    const errEl= document.getElementById('c-error')!;

    // Clear previous data
    nameEl.textContent = '';
    capitalEl.textContent = '';
    regionEl.textContent = '';
    incomeEl.textContent = '';
    lendingEl.textContent = '';
    coordsEl.textContent = '';
    errEl.textContent = 'Loading...';

    try {
      const url = `https://api.worldbank.org/v2/country/${iso2}?format=json`;
      const json = await (await fetch(url)).json();
      const c = json[1][0];

      if (!c) {
        errEl.textContent = 'No data found for this country.';
        return;
      }

      // Populate data
      nameEl.textContent = c.name || 'N/A';
      capitalEl.textContent = c.capitalCity || 'N/A';
      regionEl.textContent = c.region.value || 'N/A';
      incomeEl.textContent = c.incomeLevel.value || 'N/A';
      lendingEl.textContent = c.lendingType.value || 'N/A';
      coordsEl.textContent = c.latitude && c.longitude ? `${c.latitude}, ${c.longitude}` : 'N/A';
      errEl.textContent = '';
    } catch {
      errEl.textContent = 'Error fetching country data.';
    }
  }

}
