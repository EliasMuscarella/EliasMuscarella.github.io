import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './core/navbar/navbar';
import { Footer } from './core/footer/footer';
import { Tickertape } from './shared/tickertape/tickertape';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, Tickertape],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('personal-portfolio');
}
