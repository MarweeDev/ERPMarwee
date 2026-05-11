import { Component } from '@angular/core';
import { CrudPageComponent } from '../../shared/crud-page/crud-page.component';
import { CrudPageConfig } from '../../shared/crud-page/crud-page.types';

@Component({
  selector: 'app-auditoria',
  standalone: true,
  imports: [CrudPageComponent],
  template: `<app-crud-page [config]="config"></app-crud-page>`
})
export class AuditoriaComponent {
  public readonly config: CrudPageConfig = {
    title: 'Auditoria',
    eyebrow: 'Trazabilidad',
    description: 'Consulta acciones relevantes ejecutadas sobre datos administrativos.',
    endpoint: 'audit',
    readOnly: true,
    columns: [
      { key: 'createdAt', label: 'Fecha' },
      { key: 'actorProfile.email', label: 'Usuario' },
      { key: 'action', label: 'Accion' },
      { key: 'entityName', label: 'Entidad' },
      { key: 'entityId', label: 'Registro' }
    ],
    fields: []
  };
}
