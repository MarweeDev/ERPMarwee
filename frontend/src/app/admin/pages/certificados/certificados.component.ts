import { Component } from '@angular/core';
import { CrudPageComponent } from '../../shared/crud-page/crud-page.component';
import { CrudPageConfig } from '../../shared/crud-page/crud-page.types';

@Component({
  selector: 'app-certificados',
  standalone: true,
  imports: [CrudPageComponent],
  template: `<app-crud-page [config]="config"></app-crud-page>`
})
export class CertificadosComponent {
  public readonly config: CrudPageConfig = {
    title: 'Certificados',
    eyebrow: 'Gestion documental',
    description: 'Registra metadata de certificados emitidos o en borrador.',
    endpoint: 'certificates',
    uploadFolder: 'certificates',
    previewFileKey: 'filePath',
    automations: ['Generar metadata desde colaborador', 'Sugerir titulo de certificado', 'Marcar como emitido'],
    columns: [
      { key: 'title', label: 'Certificado' },
      { key: 'employee.firstName', label: 'Colaborador' },
      { key: 'certificateType.name', label: 'Tipo' },
      { key: 'status', label: 'Estado' },
      { key: 'issuedAt', label: 'Fecha' }
    ],
    fields: [
      { key: 'companyId', label: 'Empresa', defaultValue: '11111111-1111-4111-8111-111111111111', required: true },
      { key: 'employeeId', label: 'Colaborador', type: 'select', optionsEndpoint: 'employees', required: true },
      { key: 'certificateTypeId', label: 'Tipo certificado', type: 'select', optionsEndpoint: 'certificate-types' },
      { key: 'title', label: 'Titulo', required: true },
      {
        key: 'status',
        label: 'Estado',
        type: 'select',
        defaultValue: 'draft',
        options: [
          { label: 'Borrador', value: 'draft' },
          { label: 'Emitido', value: 'issued' },
          { label: 'Anulado', value: 'cancelled' }
        ]
      },
      { key: 'filePath', label: 'Archivo', type: 'file' },
      { key: 'issuedAt', label: 'Fecha emision', type: 'date' }
    ]
  };
}
