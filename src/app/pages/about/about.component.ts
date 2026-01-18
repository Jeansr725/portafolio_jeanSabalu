import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],
  imports:[CommonModule]
})
export class AboutComponent {
  skills = [
    'Angular',
    'TypeScript',
    'HTML & CSS',
    'Tailwind CSS',
    'APIs REST',
    'Git & GitHub'
  ];
}
