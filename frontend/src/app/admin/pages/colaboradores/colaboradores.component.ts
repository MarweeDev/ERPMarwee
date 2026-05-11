import { Component } from '@angular/core';
import { CrudPageComponent } from '../../shared/crud-page/crud-page.component';
import { CrudPageConfig } from '../../shared/crud-page/crud-page.types';

@Component({
  selector: 'app-colaboradores',
  standalone: true,
  imports: [CrudPageComponent],
  template: `<app-crud-page [config]="config"></app-crud-page>`
})
export class ColaboradoresComponent {
  public readonly config: CrudPageConfig = {
    title: 'Colaboradores',
    eyebrow: 'Talento humano',
    description: 'Gestiona colaboradores, cargos, areas y centros de costo asociados.',
    endpoint: 'employees',
    searchPlaceholder: 'Buscar por documento, nombre o correo',
    automations: ['Crear desde plantilla', 'Asignar datos por defecto', 'Completar desde documento'],
    columns: [
      { key: 'documentNumber', label: 'Documento' },
      { key: 'firstName', label: 'Nombre' },
      { key: 'lastName', label: 'Apellido' },
      { key: 'position.name', label: 'Cargo' },
      { key: 'status', label: 'Estado' }
    ],
    fields: [
      { key: 'companyId', label: 'Empresa', defaultValue: '11111111-1111-4111-8111-111111111111', required: true },
      { key: 'documentType', label: 'Tipo documento', defaultValue: 'CC', required: true },
      { key: 'documentNumber', label: 'Documento', required: true },
      { key: 'firstName', label: 'Nombres', required: true },
      { key: 'lastName', label: 'Apellidos', required: true },
      { key: 'email', label: 'Correo', type: 'email' },
      { key: 'phone', label: 'Telefono' },
      { key: 'hireDate', label: 'Fecha ingreso', type: 'date' },
      { key: 'departmentId', label: 'Area', type: 'select', optionsEndpoint: 'departments' },
      { key: 'positionId', label: 'Cargo', type: 'select', optionsEndpoint: 'positions' },
      { key: 'costCenterId', label: 'Centro de costo', type: 'select', optionsEndpoint: 'cost-centers' },
      { key: 'managerEmployeeId', label: 'Lider', type: 'select', optionsEndpoint: 'employees' },
      {
        key: 'employmentType',
        label: 'Tipo vinculacion',
        type: 'select',
        defaultValue: 'employee',
        options: [
          { label: 'Empleado', value: 'employee' },
          { label: 'Contratista', value: 'contractor' },
          { label: 'Temporal', value: 'temporary' },
          { label: 'Practicante', value: 'intern' }
        ]
      }
    ]
  };
}
