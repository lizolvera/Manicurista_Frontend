import { Component, inject, OnInit, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { AgendaService } from './core/services/agenda.service';
import { Icon } from './shared/icon/icon';

const SECTION_LABELS: Record<string, string> = {
  agenda: 'Agenda',
  clientas: 'Clientas',
  notificaciones: 'Notificaciones',
  disenos: 'Diseños',
  reportes: 'Reportes',
  catalogos: 'Registros',
  citas: 'Citas',
};

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Icon],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  readonly store = inject(AgendaService);
  readonly section = signal('De manicuristas');
  readonly links = [
    { path: '/agenda', label: 'Agenda', icon: 'calendar' },
    { path: '/clientas', label: 'Clientas', icon: 'clients' },
    { path: '/notificaciones', label: 'Notificaciones', icon: 'bell' },
    { path: '/disenos', label: 'Diseños', icon: 'image' },
    { path: '/reportes', label: 'Reportes', icon: 'chart' },
    { path: '/catalogos', label: 'Registros', icon: 'sparkle' },
  ];
  constructor() {
    inject(Router)
      .events.pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        const firstSegment = event.urlAfterRedirects.split('?')[0].split('/').filter(Boolean)[0];
        this.section.set(SECTION_LABELS[firstSegment ?? ''] ?? 'De manicuristas');
      });
  }
  ngOnInit() {
    void this.store.load();
  }
}
