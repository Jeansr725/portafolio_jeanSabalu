import { Component } from '@angular/core';

@Component({
  selector: 'app-error',
  standalone: true,
  template: `
    <section>
      <h1>Error 404</h1>
      <p>Página no encontrada</p>
      <a routerLink="/home">Volver al inicio</a>
    </section>
  `
})
export class noFoundPageComponent {}
