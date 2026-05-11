import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.css'
})
export class AdminLayoutComponent {
  public readonly user$;
  public isCollapsed = false;
  public readonly navigationItems = [
    { label: 'Dashboard', route: '/admin/dashboard', icon: 'fa-solid fa-chart-line' },
    { label: 'Colaboradores', route: '/admin/colaboradores', icon: 'fa-solid fa-user-tie' },
    { label: 'Areas', route: '/admin/areas', icon: 'fa-solid fa-building-user' },
    { label: 'Cargos', route: '/admin/cargos', icon: 'fa-solid fa-id-badge' },
    { label: 'Centros de costo', route: '/admin/centros-costo', icon: 'fa-solid fa-layer-group' },
    { label: 'Organigrama', route: '/admin/organigrama', icon: 'fa-solid fa-sitemap' },
    { label: 'Datos bancarios', route: '/admin/bancos', icon: 'fa-solid fa-building-columns' },
    { label: 'Certificados', route: '/admin/certificados', icon: 'fa-solid fa-file-signature' },
    { label: 'Documentos', route: '/admin/documentos', icon: 'fa-solid fa-folder-open' },
    { label: 'Usuarios y roles', route: '/admin/usuarios-roles', icon: 'fa-solid fa-user-shield' },
    { label: 'Auditoria', route: '/admin/auditoria', icon: 'fa-solid fa-clipboard-check' }
  ];

  constructor(private readonly auth: AuthService) {
    this.user$ = this.auth.user$;
  }

  public logout() {
    this.auth.logout();
  }

  public toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }
}
