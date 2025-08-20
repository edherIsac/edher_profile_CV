import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  standalone: false
})
export class NavbarComponent {
  isScrolled = false;
  isMobileMenuOpen = false;
  activeSection = 'home';

  navItems = [
    { id: 'home', label: 'Inicio', href: '#home' },
    { id: 'about', label: 'Sobre Mí', href: '#about' },
    { id: 'skills', label: 'Habilidades', href: '#skills' },
    { id: 'experience', label: 'Experiencia', href: '#experience' },
    { id: 'projects', label: 'Proyectos', href: '#projects' },
    { id: 'contact', label: 'Contacto', href: '#contact' }
  ];

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.isScrolled = window.scrollY > 50;
    this.updateActiveSection();
  }

  @HostListener('window:resize', [])
  onWindowResize(): void {
    if (window.innerWidth >= 768) {
      this.isMobileMenuOpen = false;
    }
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }

  private updateActiveSection(): void {
    const sections = this.navItems.map(item => item.id);
    const scrollPosition = window.scrollY + 100;

    for (let i = sections.length - 1; i >= 0; i--) {
      const section = document.getElementById(sections[i]);
      if (section && section.offsetTop <= scrollPosition) {
        this.activeSection = sections[i];
        break;
      }
    }
  }
}
