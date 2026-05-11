import { Component } from '@angular/core';
import { CrudPageComponent } from '../../shared/crud-page/crud-page.component';
import { CrudPageConfig } from '../../shared/crud-page/crud-page.types';

@Component({
  selector: 'app-organigrama',
  standalone: true,
  imports: [CrudPageComponent],
  template: `<app-crud-page [config]="config"></app-crud-page>`
})
export class OrganigramaComponent {
  public readonly config: CrudPageConfig = {
    title: 'Organigrama',
    eyebrow: 'Jerarquia',
    description: 'Consulta y ajusta relaciones de liderazgo entre colaboradores.',
    endpoint: 'employees',
    columns: [
      { key: 'firstName', label: 'Colaborador' },
      { key: 'lastName', label: 'Apellido' },
      { key: 'manager.firstName', label: 'Lider' },
      { key: 'department.name', label: 'Area' },
      { key: 'status', label: 'Estado' }
    ],
    fields: [
      { key: 'companyId', label: 'Empresa', defaultValue: '11111111-1111-4111-8111-111111111111', required: true },
      { key: 'documentNumber', label: 'Documento', required: true },
      { key: 'firstName', label: 'Nombres', required: true },
      { key: 'lastName', label: 'Apellidos', required: true },
      { key: 'managerEmployeeId', label: 'Lider', type: 'select', optionsEndpoint: 'employees' },
      { key: 'departmentId', label: 'Area', type: 'select', optionsEndpoint: 'departments' }
    ]
  };
}
