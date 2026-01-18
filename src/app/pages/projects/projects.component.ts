import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ],
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {
  projects = [
    {
      title: 'Sistema de Gestión',
      description: 'Dashboard administrativo con Angular',
      tech: ['Angular', 'TypeScript', 'Tailwind'],
      github: 'https://github.com/tuusuario/proyecto'
    }
  ];
}
