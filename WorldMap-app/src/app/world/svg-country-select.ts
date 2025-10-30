import { Directive } from '@angular/core';
import { EventEmitter } from '@angular/core';
import { HostListener } from '@angular/core';
import { Output } from '@angular/core';
import { Renderer2 } from '@angular/core';

@Directive({
  selector: '[appSvgCountrySelect]',
  standalone: true
})

export class SvgCountrySelect {
  @Output() countrySelected = new EventEmitter<{ countryCode: string }>();
  private lastActive: SVGPathElement | null = null;

  constructor(private renderer: Renderer2) { }

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent) {
    const target = event.target as SVGPathElement;
    if (target && target.tagName.toLowerCase() === 'path' && target.id) {
      // Emit the selected country code
      this.countrySelected.emit({ countryCode: target.id });

      // Highlight the selected country
      if (this.lastActive) {
        this.renderer.removeClass(this.lastActive, 'active-country');
      }
      this.renderer.addClass(target, 'active-country');
      this.lastActive = target;
    }
  }

}
