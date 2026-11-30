import { Component } from '@angular/core';
import { ProductoCrudComponent } from './producto-crud.component';

@Component({
  selector: 'app-root',
  imports: [ProductoCrudComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {}