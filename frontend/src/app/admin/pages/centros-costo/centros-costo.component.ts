import { Component } from '@angular/core';
import { CrudPageComponent } from '../../shared/crud-page/crud-page.component';
import { CrudPageConfig } from '../../shared/crud-page/crud-page.types';

@Component({
  selector: 'app-centros-costo',
  standalone: true,
  imports: [CrudPageComponent],
  template: `<app-crud-page [config]="config"></app-crud-page>`
})
export class CentrosCostoComponent {
  public readonly config: CrudPageConfig = {
    title: 'Centros de costo',
    eyebrow: 'Control financiero',
    description: 'Clasifica personas y procesos por unidad financiera.',
    endpoint: 'cost-centers',
    columns: [
      { key: 'code', label: 'Codigo' },
      { key: 'name', label: 'Nombre' },
      { key: 'description', label: 'Descripcion' },
      { key: 'isActive', label: 'Activo' }
    ],
    fields: [
      { key: 'companyId', label: 'Empresa', defaultValue: '11111111-1111-4111-8111-111111111111', required: true },
      { key: 'code', label: 'Codigo', required: true },
      { key: 'name', label: 'Nombre', required: true },
      { key: 'description', label: 'Descripcion' }
    ]
  };
}
