import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private url = '/api';
  private data = map((r: any) => r.data ?? r);

  categorias() { return this.http.get<any>(`${this.url}/categorias`).pipe(this.data); }
  reclamos() { return this.http.get<any>(`${this.url}/reclamos`).pipe(this.data); }
  reclamo(id: string) { return this.http.get<any>(`${this.url}/reclamos/${id}`).pipe(this.data); }
  crear(body: any) { return this.http.post<any>(`${this.url}/reclamos`, body); }
}


