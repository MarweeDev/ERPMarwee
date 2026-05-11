import { Component } from '@angular/core';
import { CrudPageComponent } from '../../shared/crud-page/crud-page.component';
import { CrudPageConfig } from '../../shared/crud-page/crud-page.types';

@Component({
  selector: 'app-areas',
  standalone: true,
  imports: [CrudPageComponent],
  template: `<app-crud-page [config]="config"></app-crud-page>`
})
export class AreasComponent {
  public readonly config: CrudPageConfig = {
    title: 'Areas',
    eyebrow: 'Estructura empresarial',
    description: 'Administra departamentos y dependencias internas de Marwee.',
    endpoint: 'departments',
    columns: [
      { key: 'name', label: 'Area' },
      { key: 'description', label: 'Descripcion' },
      { key: 'parentDepartment.name', label: 'Area padre' },
      { key: 'isActive', label: 'Activa' }
    ],
    fields: [
      { key: 'companyId', label: 'Empresa', defaultValue: '11111111-1111-4111-8111-111111111111', required: true },
      { key: 'name', label: 'Nombre', required: true },
      { key: 'description', label: 'Descripcion' },
      { key: 'parentDepartmentId', label: 'Area padre', type: 'select', optionsEndpoint: 'departments' }
    ]
  };
}
