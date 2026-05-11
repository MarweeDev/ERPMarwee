import { Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';

@Injectable({ providedIn: 'root' })
export class CrudService {
  constructor(private readonly api: ApiService) {}

  public list(endpoint: string, params: Record<string, string | number | boolean | undefined> = {}) {
    return this.api.list<Record<string, any>>(endpoint, params);
  }

  public create(endpoint: string, payload: Record<string, unknown>) {
    return this.api.create<Record<string, any>>(endpoint, payload);
  }

  public update(endpoint: string, id: string, payload: Record<string, unknown>) {
    return this.api.update<Record<string, any>>(endpoint, id, payload);
  }

  public deactivate(endpoint: string, id: string) {
    return this.api.deactivate<Record<string, any>>(endpoint, id);
  }

  public uploadFile(file: File, folder: 'documents' | 'certificates') {
    return this.api.uploadFile(file, folder);
  }

  public previewFile(filePath: string) {
    return this.api.previewFile(filePath);
  }
}
