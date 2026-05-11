import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from './api.config';

export interface ApiResponse<T> {
  data: T;
  meta?: {
    page: number;
    pageSize: number;
    total: number;
  };
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private readonly http: HttpClient) {}

  public list<T>(endpoint: string, params: Record<string, string | number | boolean | undefined> = {}): Observable<ApiResponse<T[]>> {
    let httpParams = new HttpParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        httpParams = httpParams.set(key, String(value));
      }
    });

    return this.http.get<ApiResponse<T[]>>(`${API_BASE_URL}/${endpoint}`, { params: httpParams });
  }

  public get<T>(endpoint: string, id: string): Observable<ApiResponse<T>> {
    return this.http.get<ApiResponse<T>>(`${API_BASE_URL}/${endpoint}/${id}`);
  }

  public create<T>(endpoint: string, payload: Record<string, unknown>): Observable<ApiResponse<T>> {
    return this.http.post<ApiResponse<T>>(`${API_BASE_URL}/${endpoint}`, payload);
  }

  public update<T>(endpoint: string, id: string, payload: Record<string, unknown>): Observable<ApiResponse<T>> {
    return this.http.put<ApiResponse<T>>(`${API_BASE_URL}/${endpoint}/${id}`, payload);
  }

  public deactivate<T>(endpoint: string, id: string): Observable<ApiResponse<T>> {
    return this.http.patch<ApiResponse<T>>(`${API_BASE_URL}/${endpoint}/${id}/deactivate`, {});
  }

  public uploadFile(file: File, folder: 'documents' | 'certificates'): Observable<ApiResponse<{ filePath: string }>> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);
    return this.http.post<ApiResponse<{ filePath: string }>>(`${API_BASE_URL}/files/upload`, formData);
  }

  public previewFile(filePath: string) {
    return this.http.get(`${API_BASE_URL}/files/preview/${filePath}`, { responseType: 'blob' });
  }
}
