export type CrudFieldType = 'text' | 'email' | 'date' | 'select' | 'checkbox' | 'file';

export interface CrudOption {
  label: string;
  value: string | boolean;
}

export interface CrudField {
  key: string;
  label: string;
  type?: CrudFieldType;
  required?: boolean;
  defaultValue?: unknown;
  options?: CrudOption[];
  optionsEndpoint?: string;
  optionLabelKey?: string;
}

export interface CrudColumn {
  key: string;
  label: string;
}

export interface CrudPageConfig {
  title: string;
  eyebrow: string;
  description: string;
  endpoint: string;
  columns: CrudColumn[];
  fields: CrudField[];
  searchPlaceholder?: string;
  readOnly?: boolean;
  uploadFolder?: 'documents' | 'certificates';
  previewFileKey?: string;
  automations?: string[];
}
