import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Shipment } from './list/list';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ShipmentsService {
  private http = inject(HttpClient);

  getAll(): Observable<Shipment[]> {
    return this.http.get<Shipment[]>(`${environment.apiUrl}/shipments`);
  }

  create(data: any) {
    return this.http.post(`${environment.apiUrl}/shipments`, data);
  }
}
