import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ShipmentsService {
  private http = inject(HttpClient);

  getAll() {
    return this.http.get(`${environment.apiUrl}/shipments`);
  }

  create(data: any) {
    return this.http.post(`${environment.apiUrl}/shipments`, data);
  }
}
