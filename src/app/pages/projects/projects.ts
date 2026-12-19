import { Component } from '@angular/core';
import { projects } from './content';

@Component({
  imports: [],
  selector: 'app-projects',
  styleUrl: './projects.css',
  templateUrl: './projects.html',
})
export class Projects {
  projects = projects;
}
