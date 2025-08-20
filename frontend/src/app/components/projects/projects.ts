import { Component } from '@angular/core';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  standalone: false
})
export class ProjectsComponent {
  selectedCategory = 'Todos';
  categories = ['Todos', 'Web', 'Móvil', 'Full Stack', 'UI/UX'];

  projects: Project[] = [
    {
      id: 1,
      title: 'E-Commerce Platform Dihops',
      description: 'Plataforma de comercio electrónico completa para Dihops Solutions con sistema de pagos, gestión de inventario, panel de administración y analytics.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
      technologies: ['Angular', 'NestJS', 'MongoDB', 'Stripe', 'AWS', 'Docker'],
      category: 'Full Stack',
      liveUrl: 'https://ecommerce.dihops.com',
      githubUrl: 'https://github.com/edher-arroyo/dihops-ecommerce',
      featured: true
    },
    {
      id: 2,
      title: 'TaskFlow - Gestión de Proyectos',
      description: 'Aplicación móvil para gestión de tareas y proyectos con sincronización en tiempo real, notificaciones push y dashboard de métricas.',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
      technologies: ['React Native', 'Firebase', 'Redux', 'Push Notifications', 'GraphQL'],
      category: 'Móvil',
      liveUrl: 'https://play.google.com/store/apps/details?id=com.taskflow.app',
      githubUrl: 'https://github.com/edher-arroyo/taskflow-app',
      featured: true
    },
    {
      id: 3,
      title: 'Portfolio Personal',
      description: 'Sitio web personal responsive con diseño moderno, animaciones GSAP, optimización SEO y integración con CMS headless.',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop',
      technologies: ['Angular', 'Tailwind CSS', 'TypeScript', 'GSAP', 'Strapi CMS'],
      category: 'Web',
      liveUrl: 'https://edher-arroyo.dev',
      githubUrl: 'https://github.com/edher-arroyo/portfolio',
      featured: false
    },
    {
      id: 4,
      title: 'ChatApp Pro - Comunicación Empresarial',
      description: 'Aplicación de chat en tiempo real para empresas con WebSockets, autenticación JWT, encriptación end-to-end y almacenamiento seguro.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
      technologies: ['React', 'Socket.io', 'Express.js', 'PostgreSQL', 'Redis', 'JWT'],
      category: 'Full Stack',
      liveUrl: 'https://chatapp-pro.dihops.com',
      githubUrl: 'https://github.com/edher-arroyo/chatapp-pro',
      featured: false
    },
    {
      id: 5,
      title: 'WeatherHub - Dashboard Meteorológico',
      description: 'Dashboard meteorológico empresarial con mapas interactivos, pronósticos detallados, API de múltiples fuentes y alertas personalizables.',
      image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=600&h=400&fit=crop',
      technologies: ['Vue.js', 'D3.js', 'OpenWeather API', 'Chart.js', 'Leaflet Maps'],
      category: 'Web',
      liveUrl: 'https://weatherhub.dihops.com',
      githubUrl: 'https://github.com/edher-arroyo/weatherhub',
      featured: false
    },
    {
      id: 6,
      title: 'FitTrack - Seguimiento de Ejercicios',
      description: 'Aplicación móvil para seguimiento de ejercicios con métricas personalizadas, sincronización con wearables y planificación de rutinas.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop',
      technologies: ['React Native', 'GraphQL', 'PostgreSQL', 'HealthKit', 'Apple Watch'],
      category: 'Móvil',
      liveUrl: 'https://apps.apple.com/app/fittrack-pro',
      githubUrl: 'https://github.com/edher-arroyo/fittrack-app',
      featured: false
    }
  ];

  filteredProjects: Project[] = this.projects;

  filterByCategory(category: string): void {
    this.selectedCategory = category;
  }

  filterProjects(category: string) {
    this.selectedCategory = category;
    if (category === 'Todos') {
      this.filteredProjects = this.projects;
    } else {
      this.filteredProjects = this.projects.filter(project => project.category === category);
    }
  }
}
