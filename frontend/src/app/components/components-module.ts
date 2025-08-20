import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { ComponentsRoutingModule } from './components-routing-module';
import { HeroComponent } from './hero/hero';
import { AboutComponent } from './hero/about';
import { SkillsComponent } from './skills/skills';
import { ExperienceComponent } from './experience/experience';
import { ProjectsComponent } from './projects/projects';
import { ContactComponent } from './contact/contact';
import { FooterComponent } from './footer/footer';
import { NavbarComponent } from './navbar/navbar';

@NgModule({
  declarations: [
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    ContactComponent,
    FooterComponent,
    NavbarComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ComponentsRoutingModule
  ],
  exports: [
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    ContactComponent,
    FooterComponent,
    NavbarComponent
  ]
})
export class ComponentsModule { }
