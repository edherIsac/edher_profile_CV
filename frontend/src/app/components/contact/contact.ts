import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  standalone: false
})
export class ContactComponent {
  contactForm: FormGroup;
  isSubmitting = false;
  submitMessage: { type: 'success' | 'error'; message: string } | null = null;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.isSubmitting = true;
      
      // Simular envío del formulario
      setTimeout(() => {
        this.isSubmitting = false;
        this.submitMessage = {
          type: 'success',
          message: '¡Mensaje enviado exitosamente! Te responderé pronto.'
        };
        
        // Limpiar el formulario
        this.contactForm.reset();
        
        // Ocultar el mensaje después de 5 segundos
        setTimeout(() => {
          this.submitMessage = null;
        }, 5000);
      }, 2000);
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched() {
    Object.keys(this.contactForm.controls).forEach(key => {
      const control = this.contactForm.get(key);
      control?.markAsTouched();
    });
  }
}
