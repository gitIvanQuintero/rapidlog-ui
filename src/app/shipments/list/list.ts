import { Component, OnInit } from '@angular/core';
import { ShipmentsService } from '../shipments';

@Component({
  selector: 'app-shipments-list',
  template: `
    <h2>Shipments</h2>
    <ul>
      <li *ngFor="let s of shipments">{{ s.id }} - {{ s.status }}</li>
    </ul>
  `,
})
export class ListComponent implements OnInit {
  shipments: any[] = [];

  constructor(private service: ShipmentsService) {}

  ngOnInit() {
    this.service.getAll().subscribe((data) => (this.shipments = data as any[]));
  }
}
