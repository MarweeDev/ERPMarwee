import { Component } from '@angular/core';
import { CrudPageComponent } from '../../shared/crud-page/crud-page.component';
import { CrudPageConfig } from '../../shared/crud-page/crud-page.types';

@Component({
  selector: 'app-documentos',
  standalone: true,
  imports: [CrudPageComponent],
  template: `<app-crud-page [config]="config"></app-crud-page>`
})
export class DocumentosComponent {
  public readonly config: CrudPageConfig = {
    title: 'Documentos',
    eyebrow: 'Archivo interno',
    description: 'Guarda metadata de soportes, contratos y archivos administrativos.',
    endpoint: 'documents',
    uploadFolder: 'documents',
    previewFileKey: 'filePath',
    automations: ['Clasificar por tipo de archivo', 'Asociar a colaborador seleccionado', 'Sugerir ruta documental'],
    columns: [
      { key: 'title', label: 'Documento' },
      { key: 'documentType', label: 'Tipo' },
      { key: 'employee.firstName', label: 'Colaborador' },
      { key: 'filePath', label: 'Ruta' },
      { key: 'isActive', label: 'Activo' }
    ],
    fields: [
      { key: 'companyId', label: 'Empresa', defaultValue: '11111111-1111-4111-8111-111111111111', required: true },
      { key: 'employeeId', label: 'Colaborador', type: 'select', optionsEndpoint: 'employees' },
      { key: 'title', label: 'Titulo', required: true },
      { key: 'documentType', label: 'Tipo documento', required: true },
      { key: 'filePath', label: 'Archivo', type: 'file', required: true }
    ]
  };
}
