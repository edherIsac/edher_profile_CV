import { Component, OnInit } from '@angular/core';
import { AnimationService } from './services/animation.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  standalone: false
})
export class App implements OnInit {
  title = 'Edher Arroyo - Portfolio';

  constructor(private animationService: AnimationService) {}

  ngOnInit() {
    // Suscribirse a los eventos de animación
    this.animationService.getAnimationTriggered().subscribe(sectionId => {
      console.log(`Animación activada para la sección: ${sectionId}`);
    });
  }
}
