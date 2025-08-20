import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AnimationService {
  private animationTriggered = new BehaviorSubject<string>('');

  constructor() {
    // Inicializar después de que el DOM esté listo
    setTimeout(() => {
      this.initializeIntersectionObserver();
      this.triggerInitialAnimations();
    }, 200);
  }

  private initializeIntersectionObserver(): void {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          this.triggerAnimation(sectionId);
        }
      });
    }, observerOptions);

    // Observar todas las secciones
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => observer.observe(section));
  }

  private triggerInitialAnimations(): void {
    // Activar animaciones de la primera sección inmediatamente
    const firstSection = document.getElementById('home');
    if (firstSection) {
      this.triggerAnimation('home');
    }
  }

  private triggerAnimation(sectionId: string): void {
    this.animationTriggered.next(sectionId);
    
    const section = document.getElementById(sectionId);
    if (section) {
      const animatedElements = section.querySelectorAll('.animate-on-scroll');
      animatedElements.forEach((element, index) => {
        // Delay escalonado para efecto cascada
        setTimeout(() => {
          element.classList.add('animate-triggered');
        }, index * 100);
      });
    }
  }

  getAnimationTriggered() {
    return this.animationTriggered.asObservable();
  }

  // Método para forzar la activación de animaciones
  forceAnimation(sectionId: string): void {
    this.triggerAnimation(sectionId);
  }
}
