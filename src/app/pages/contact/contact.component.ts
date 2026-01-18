import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  name = '';
  email = '';
  message = '';

  submit(): void {
    console.log({
      name: this.name,
      email: this.email,
      message: this.message
    });

    alert('Mensaje enviado (demo)');
    this.name = '';
    this.email = '';
    this.message = '';
  }
}
