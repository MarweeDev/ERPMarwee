import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

interface ModulePageData {
  eyebrow: string;
  title: string;
  description: string;
  stats: string[];
  actions: string[];
  columns: string[];
  insights?: string[];
  workflow?: string[];
  emptyState?: string;
  tone?: string;
}

@Component({
  selector: 'app-admin-module-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-module-page.component.html',
  styleUrl: './admin-module-page.component.css'
})
export class AdminModulePageComponent {
  public readonly page: ModulePageData;

  constructor(private readonly route: ActivatedRoute) {
    this.page = this.route.snapshot.data as ModulePageData;
  }
}
