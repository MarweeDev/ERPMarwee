import { Component } from '@angular/core';
import { CrudPageComponent } from '../../shared/crud-page/crud-page.component';
import { CrudPageConfig } from '../../shared/crud-page/crud-page.types';

@Component({
  selector: 'app-bancos',
  standalone: true,
  imports: [CrudPageComponent],
  template: `<app-crud-page [config]="config"></app-crud-page>`
})
export class BancosComponent {
  public readonly config: CrudPageConfig = {
    title: 'Datos bancarios',
    eyebrow: 'Informacion sensible',
    description: 'Administra cuentas bancarias asociadas a colaboradores.',
    endpoint: 'bank-accounts',
    columns: [
      { key: 'employee.firstName', label: 'Colaborador' },
      { key: 'bankName', label: 'Banco' },
      { key: 'accountType', label: 'Tipo' },
      { key: 'accountNumber', label: 'Cuenta' },
      { key: 'isActive', label: 'Activa' }
    ],
    fields: [
      { key: 'employeeId', label: 'Colaborador', type: 'select', optionsEndpoint: 'employees', required: true },
      { key: 'bankName', label: 'Banco', required: true },
      {
        key: 'accountType',
        label: 'Tipo de cuenta',
        type: 'select',
        required: true,
        defaultValue: 'savings',
        options: [
          { label: 'Ahorros', value: 'savings' },
          { label: 'Corriente', value: 'checking' },
          { label: 'Otra', value: 'other' }
        ]
      },
      { key: 'accountNumber', label: 'Numero cuenta', required: true },
      { key: 'accountHolder', label: 'Titular' },
      { key: 'isPrimary', label: 'Cuenta principal', type: 'checkbox', defaultValue: true }
    ]
  };
}
