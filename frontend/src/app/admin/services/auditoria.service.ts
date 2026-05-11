import { Injectable } from '@angular/core';
import { CrudService } from '../../core/data/crud.service';

@Injectable({ providedIn: 'root' })
export class AuditoriaService {
  private readonly endpoint = 'audit';
  constructor(private readonly crud: CrudService) {}
  list(params = {}) { return this.crud.list(this.endpoint, params); }
}
