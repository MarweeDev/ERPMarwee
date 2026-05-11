import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CrudService } from '../../../core/data/crud.service';
import { CrudField, CrudOption, CrudPageConfig } from './crud-page.types';

@Component({
  selector: 'app-crud-page',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './crud-page.component.html',
  styleUrl: './crud-page.component.css'
})
export class CrudPageComponent implements OnInit {
  @Input({ required: true }) config!: CrudPageConfig;

  public rows: Record<string, any>[] = [];
  public isLoading = false;
  public errorMessage = '';
  public search = '';
  public selected: Record<string, any> | null = null;
  public previewUrl: SafeResourceUrl | null = null;
  private previewObjectUrl = '';
  public previewTitle = '';
  public options: Record<string, CrudOption[]> = {};
  public readonly form;

  constructor(
    private readonly fb: FormBuilder,
    private readonly crud: CrudService,
    private readonly sanitizer: DomSanitizer
  ) {
    this.form = this.fb.group({});
  }

  public ngOnInit() {
    this.buildForm();
    this.loadOptions();
    this.load();
  }

  public load() {
    this.isLoading = true;
    this.errorMessage = '';

    this.crud.list(this.config.endpoint, { search: this.search, pageSize: 50 }).subscribe({
      next: (response) => {
        this.rows = response.data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'No fue posible cargar los datos.';
        this.isLoading = false;
      }
    });
  }

  public edit(row: Record<string, any>) {
    this.selected = row;
    const value = this.config.fields.reduce((acc, field) => {
      acc[field.key] = this.readValue(row, field.key) ?? field.defaultValue ?? '';
      return acc;
    }, {} as Record<string, unknown>);
    this.form.patchValue(value);
  }

  public reset() {
    this.selected = null;
    this.form.reset(this.defaultFormValue());
  }

  public save() {
    if (this.config.readOnly) return;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.normalizePayload(this.form.getRawValue());
    const request = this.selected
      ? this.crud.update(this.config.endpoint, this.selected['id'], payload)
      : this.crud.create(this.config.endpoint, payload);

    request.subscribe({
      next: () => {
        this.reset();
        this.load();
      },
      error: () => {
        this.errorMessage = 'No fue posible guardar el registro.';
      }
    });
  }

  public deactivate(row: Record<string, any>) {
    if (this.config.readOnly) return;

    this.crud.deactivate(this.config.endpoint, row['id']).subscribe({
      next: () => this.load(),
      error: () => this.errorMessage = 'No fue posible desactivar el registro.'
    });
  }

  public upload(event: Event, field: CrudField) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file || !this.config.uploadFolder) return;

    this.errorMessage = '';
    this.crud.uploadFile(file, this.config.uploadFolder).subscribe({
      next: (response) => this.form.patchValue({ [field.key]: response.data.filePath }),
      error: () => this.errorMessage = 'No fue posible cargar el archivo.'
    });
  }

  public preview(row: Record<string, any>) {
    const key = this.config.previewFileKey ?? 'filePath';
    const filePath = this.readValue(row, key);

    if (!filePath) {
      this.errorMessage = 'Este registro no tiene archivo para previsualizar.';
      return;
    }

    this.crud.previewFile(filePath).subscribe({
      next: (blob) => {
        if (this.previewObjectUrl) URL.revokeObjectURL(this.previewObjectUrl);
        this.previewObjectUrl = URL.createObjectURL(blob);
        this.previewUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.previewObjectUrl);
        this.previewTitle = this.display(row, 'title');
      },
      error: () => this.errorMessage = 'No fue posible abrir la vista previa.'
    });
  }

  public closePreview() {
    if (this.previewObjectUrl) URL.revokeObjectURL(this.previewObjectUrl);
    this.previewObjectUrl = '';
    this.previewUrl = null;
    this.previewTitle = '';
  }

  public display(row: Record<string, any>, key: string) {
    const value: any = this.readValue(row, key);
    if (value === true) return 'Si';
    if (value === false) return 'No';
    if (value === null || value === undefined || value === '') return '-';
    if (typeof value === 'string' && value.includes('T')) return value.split('T')[0];
    return String(value);
  }

  public fieldOptions(field: CrudField) {
    return field.options ?? this.options[field.key] ?? [];
  }

  private buildForm() {
    this.config.fields.forEach((field) => {
      this.form.addControl(
        field.key,
        this.fb.control(field.defaultValue ?? '', field.required ? Validators.required : undefined)
      );
    });
    this.form.reset(this.defaultFormValue());
  }

  private loadOptions() {
    this.config.fields
      .filter((field) => field.optionsEndpoint)
      .forEach((field) => {
        this.crud.list(field.optionsEndpoint ?? '', { pageSize: 100 }).subscribe({
          next: (response) => {
            this.options[field.key] = response.data.map((item) => ({
              value: item['id'],
              label: this.optionLabel(item, field.optionLabelKey)
            }));
          }
        });
      });
  }

  private optionLabel(item: Record<string, any>, labelKey?: string) {
    if (labelKey) return this.display(item, labelKey);
    return item['name'] ?? item['fullName'] ?? `${item['firstName'] ?? ''} ${item['lastName'] ?? ''}`.trim() ?? item['id'];
  }

  private defaultFormValue() {
    return this.config.fields.reduce((acc, field) => {
      acc[field.key] = field.defaultValue ?? '';
      return acc;
    }, {} as Record<string, unknown>);
  }

  private normalizePayload(raw: Record<string, any>) {
    return Object.entries(raw).reduce((acc, [key, value]) => {
      if (value === '') {
        acc[key] = null;
      } else {
        acc[key] = value;
      }
      return acc;
    }, {} as Record<string, unknown>);
  }

  private readValue(row: Record<string, any>, key: string): any {
    return key.split('.').reduce((value, segment) => value?.[segment], row);
  }
}
