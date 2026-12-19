import { Component } from '@angular/core';
import { content } from './content';

@Component({
  imports: [],
  selector: 'app-experience',
  styleUrl: './experience.css',
  templateUrl: './experience.html',
})
export class Experience {
  experienceData = content;
}
