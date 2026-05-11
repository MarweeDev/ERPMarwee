import { Injectable } from '@angular/core';
import { CrudService } from '../../core/data/crud.service';

@Injectable({ providedIn: 'root' })
export class CentrosCostoService {
  private readonly endpoint = 'cost-centers';
  constructor(private readonly crud: CrudService) {}
  list(params = {}) { return this.crud.list(this.endpoint, params); }
  create(payload: Record<string, unknown>) { return this.crud.create(this.endpoint, payload); }
  update(id: string, payload: Record<string, unknown>) { return this.crud.update(this.endpoint, id, payload); }
  deactivate(id: string) { return this.crud.deactivate(this.endpoint, id); }
}
