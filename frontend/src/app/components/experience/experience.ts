import { Component } from '@angular/core';

interface Experience {
  company: string;
  position: string;
  period: string;
  description: string;
  technologies: string[];
  achievements: string[];
  logo?: string;
}

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  standalone: false
})
export class ExperienceComponent {
  experiences: Experience[] = [
    {
      company: 'Dihops Solutions',
      position: 'Senior Full Stack Developer',
      period: 'Enero 2023 - Presente',
      description: 'Lidero el desarrollo de aplicaciones web empresariales y soluciones cloud utilizando tecnologías modernas como Angular, NestJS y microservicios.',
      technologies: ['Angular', 'NestJS', 'MongoDB', 'Docker', 'AWS', 'TypeScript'],
      achievements: [
        'Implementé arquitectura de microservicios que mejoró el rendimiento en un 45%',
        'Lideré un equipo de 6 desarrolladores en proyectos críticos de la empresa',
        'Reduje el tiempo de deployment de 3 horas a 20 minutos con CI/CD automatizado',
        'Desarrollé sistema de autenticación JWT con refresh tokens y roles'
      ],
      logo: 'https://via.placeholder.com/48x48/64FFDA/0A192F?text=DH'
    },
    {
      company: 'TechCorp México',
      position: 'Full Stack Developer',
      period: 'Marzo 2021 - Diciembre 2022',
      description: 'Desarrollé aplicaciones web y móviles para startups y empresas medianas, especializándome en React Native y APIs RESTful.',
      technologies: ['React', 'React Native', 'Express.js', 'PostgreSQL', 'Firebase', 'Redux'],
      achievements: [
        'Desarrollé 6 aplicaciones móviles que alcanzaron 80k+ descargas',
        'Creé sistema de autenticación JWT con refresh tokens y 2FA',
        'Implementé notificaciones push en tiempo real con Firebase Cloud Messaging',
        'Optimicé el rendimiento de APIs reduciendo tiempo de respuesta en 60%'
      ],
      logo: 'https://via.placeholder.com/48x48/64FFDA/0A192F?text=TC'
    },
    {
      company: 'Digital Dynamics',
      position: 'Frontend Developer',
      period: 'Junio 2020 - Febrero 2021',
      description: 'Me enfoqué en crear interfaces de usuario excepcionales y experiencias de usuario optimizadas para aplicaciones web.',
      technologies: ['Angular', 'TypeScript', 'SCSS', 'RxJS', 'Jest', 'Storybook'],
      achievements: [
        'Mejoré el rendimiento de la aplicación en un 70% con lazy loading',
        'Implementé sistema de componentes reutilizables con Storybook',
        'Reduje el tiempo de carga de páginas en un 55% con optimizaciones',
        'Creé sistema de testing automatizado con Jest y Testing Library'
      ],
      logo: 'https://via.placeholder.com/48x48/64FFDA/0A192F?text=DD'
    },
    {
      company: 'StartupHub México',
      position: 'Junior Developer',
      period: 'Enero 2020 - Mayo 2020',
      description: 'Comencé mi carrera desarrollando aplicaciones web básicas y aprendiendo mejores prácticas de desarrollo moderno.',
      technologies: ['JavaScript', 'HTML', 'CSS', 'PHP', 'MySQL', 'Git'],
      achievements: [
        'Desarrollé 4 sitios web completos para clientes de la startup',
        'Aprendí metodologías ágiles y control de versiones con Git',
        'Implementé responsive design en todos los proyectos',
        'Participé en code reviews y aprendí mejores prácticas del equipo'
      ],
      logo: 'https://via.placeholder.com/48x48/64FFDA/0A192F?text=SH'
    }
  ];
}
