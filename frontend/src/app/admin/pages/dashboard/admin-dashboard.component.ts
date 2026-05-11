import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { forkJoin } from 'rxjs';
import { ApiService } from '../../../core/api/api.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent {
  public metrics = [
    { label: 'Colaboradores', value: 0, text: 'Registros activos en la plataforma.' },
    { label: 'Certificados', value: 0, text: 'Documentos laborales en gestion.' },
    { label: 'Centros de costo', value: 0, text: 'Unidades financieras parametrizadas.' },
    { label: 'Auditoria', value: 0, text: 'Eventos administrativos registrados.' }
  ];

  constructor(private readonly api: ApiService) {
    this.loadMetrics();
  }

  private loadMetrics() {
    forkJoin({
      employees: this.api.list('employees', { pageSize: 1 }),
      certificates: this.api.list('certificates', { pageSize: 1 }),
      costCenters: this.api.list('cost-centers', { pageSize: 1 }),
      audit: this.api.list('audit', { pageSize: 1 })
    }).subscribe({
      next: (response) => {
        this.metrics = [
          { ...this.metrics[0], value: response.employees.meta?.total ?? response.employees.data.length },
          { ...this.metrics[1], value: response.certificates.meta?.total ?? response.certificates.data.length },
          { ...this.metrics[2], value: response.costCenters.meta?.total ?? response.costCenters.data.length },
          { ...this.metrics[3], value: response.audit.meta?.total ?? response.audit.data.length }
        ];
      }
    });
  }
}
