import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CrudService } from '../../../core/data/crud.service';

interface EmployeeNode {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  status: string;
  managerEmployeeId?: string;
  department?: { name: string };
  position?: { name: string };
  children: EmployeeNode[];
}

@Component({
  selector: 'app-organigrama',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './organigrama.component.html',
  styleUrl: './organigrama.component.css'
})
export class OrganigramaComponent implements OnInit {
  public readonly ceoPlaceholder: EmployeeNode = {
    id: 'ceo-placeholder',
    firstName: 'CEO',
    lastName: 'Vacante',
    status: 'empty',
    position: { name: 'Direccion general' },
    department: { name: 'Marwee' },
    children: []
  };
  public roots: EmployeeNode[] = [];
  public orphanEmployees: EmployeeNode[] = [];
  public flatEmployees: EmployeeNode[] = [];
  public isLoading = false;
  public errorMessage = '';
  public zoom = 1;

  constructor(private readonly crud: CrudService) {}

  public ngOnInit() {
    this.load();
  }

  public load() {
    this.isLoading = true;
    this.errorMessage = '';

    this.crud.list('employees', { pageSize: 100 }).subscribe({
      next: (response) => {
        this.flatEmployees = response.data.map((item: Record<string, any>) => ({
          id: item['id'],
          firstName: item['firstName'],
          lastName: item['lastName'],
          email: item['email'],
          status: item['status'],
          managerEmployeeId: item['managerEmployeeId'],
          department: item['department'],
          position: item['position'],
          children: []
        }));

        const tree = this.buildTree(this.flatEmployees);
        this.roots = tree.roots;
        this.orphanEmployees = tree.orphans;
        this.ceoPlaceholder.children = [...this.roots, ...this.orphanEmployees];
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'No fue posible cargar el organigrama.';
        this.isLoading = false;
      }
    });
  }

  public fullName(employee: EmployeeNode) {
    return `${employee.firstName} ${employee.lastName}`.trim();
  }

  public leaderName(employee: EmployeeNode) {
    if (employee.managerEmployeeId === employee.id) return 'CEO / raiz';
    if (!employee.managerEmployeeId) return 'CEO / raiz';
    const leader = this.flatEmployees.find((item) => item.id === employee.managerEmployeeId);
    return leader ? this.fullName(leader) : 'CEO / raiz';
  }

  public zoomIn() {
    this.zoom = Math.min(1.5, Number((this.zoom + 0.1).toFixed(2)));
  }

  public zoomOut() {
    this.zoom = Math.max(0.6, Number((this.zoom - 0.1).toFixed(2)));
  }

  public resetZoom() {
    this.zoom = 1;
  }

  private buildTree(items: EmployeeNode[]) {
    const map = new Map(items.map((item) => [item.id, { ...item, children: [] as EmployeeNode[] }]));
    const roots: EmployeeNode[] = [];
    const orphans: EmployeeNode[] = [];

    map.forEach((item) => {
      if (!item.managerEmployeeId) {
        roots.push(item);
        return;
      }

      const manager = map.get(item.managerEmployeeId);

      if (!manager || item.managerEmployeeId === item.id || this.createsCycle(item.id, item.managerEmployeeId, map)) {
        orphans.push(item);
        return;
      }

      manager.children.push(item);
    });

    return { roots, orphans };
  }

  private createsCycle(employeeId: string, managerId: string, map: Map<string, EmployeeNode>) {
    const visited = new Set<string>();
    let current = map.get(managerId);

    while (current?.managerEmployeeId) {
      if (current.managerEmployeeId === employeeId) return true;
      if (visited.has(current.managerEmployeeId)) return true;

      visited.add(current.managerEmployeeId);
      current = map.get(current.managerEmployeeId);
    }

    return false;
  }
}
