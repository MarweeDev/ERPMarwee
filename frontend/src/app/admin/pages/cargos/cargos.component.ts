import { Component } from '@angular/core';
import { CrudPageComponent } from '../../shared/crud-page/crud-page.component';
import { CrudPageConfig } from '../../shared/crud-page/crud-page.types';

@Component({
  selector: 'app-cargos',
  standalone: true,
  imports: [CrudPageComponent],
  template: `<app-crud-page [config]="config"></app-crud-page>`
})
export class CargosComponent {
  public readonly config: CrudPageConfig = {
    title: 'Cargos',
    eyebrow: 'Perfiles laborales',
    description: 'Define cargos y su relacion con las areas internas.',
    endpoint: 'positions',
    columns: [
      { key: 'name', label: 'Cargo' },
      { key: 'department.name', label: 'Area' },
      { key: 'description', label: 'Descripcion' },
      { key: 'isActive', label: 'Activo' }
    ],
    fields: [
      { key: 'companyId', label: 'Empresa', defaultValue: '11111111-1111-4111-8111-111111111111', required: true },
      { key: 'name', label: 'Nombre', required: true },
      { key: 'description', label: 'Descripcion' },
      { key: 'departmentId', label: 'Area', type: 'select', optionsEndpoint: 'departments' }
    ]
  };
}
