import { Component } from '@angular/core';
import { World } from './world/world';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ World],   
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {}
