import { Component } from '@angular/core';

interface Skill {
  name: string;
  level: number;
  category: string;
  icon: string;
}

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  standalone: false
})
export class SkillsComponent {
  frontendSkills: Skill[] = [
    { name: 'Angular', level: 95, category: 'frontend', icon: '⚡' },
    { name: 'TypeScript', level: 92, category: 'frontend', icon: '🔷' },
    { name: 'JavaScript', level: 90, category: 'frontend', icon: '🟨' },
    { name: 'HTML5', level: 95, category: 'frontend', icon: '🌐' },
    { name: 'CSS3/SCSS', level: 88, category: 'frontend', icon: '🎨' },
    { name: 'Tailwind CSS', level: 85, category: 'frontend', icon: '🎯' },
    { name: 'React', level: 80, category: 'frontend', icon: '⚛️' },
    { name: 'RxJS', level: 82, category: 'frontend', icon: '🔄' }
  ];

  backendSkills: Skill[] = [
    { name: 'NestJS', level: 90, category: 'backend', icon: '🦅' },
    { name: 'Node.js', level: 88, category: 'backend', icon: '🟢' },
    { name: 'Express.js', level: 85, category: 'backend', icon: '🚂' },
    { name: 'Python', level: 75, category: 'backend', icon: '🐍' },
    { name: 'GraphQL', level: 78, category: 'backend', icon: '🔷' },
    { name: 'REST APIs', level: 92, category: 'backend', icon: '🌐' }
  ];

  databaseSkills: Skill[] = [
    { name: 'MongoDB', level: 85, category: 'database', icon: '🍃' },
    { name: 'PostgreSQL', level: 80, category: 'database', icon: '🐘' },
    { name: 'MySQL', level: 75, category: 'database', icon: '🐬' },
    { name: 'Redis', level: 70, category: 'database', icon: '🔴' },
    { name: 'Firebase', level: 78, category: 'database', icon: '🔥' }
  ];

  toolSkills: Skill[] = [
    { name: 'Git', level: 90, category: 'tools', icon: '📚' },
    { name: 'Docker', level: 82, category: 'tools', icon: '🐳' },
    { name: 'AWS', level: 75, category: 'tools', icon: '☁️' },
    { name: 'Linux', level: 80, category: 'tools', icon: '🐧' },
    { name: 'VS Code', level: 95, category: 'tools', icon: '💻' },
    { name: 'Postman', level: 85, category: 'tools', icon: '📮' }
  ];
}
