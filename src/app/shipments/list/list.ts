import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShipmentsService } from '../shipments';
import { Observable } from 'rxjs';

export interface Shipment {
  id: number;
  origin: string;
  destination: string;
  createdAt: string;
}

@Component({
  selector: 'app-shipments-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list.html',
  styleUrls: ['./list.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListComponent implements OnInit {
  shipments$!: Observable<Shipment[]>;

  constructor(private service: ShipmentsService) {}

  ngOnInit() {
    this.shipments$ = this.service.getAll();
  }
}
