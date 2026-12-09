import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MfeContextService } from 'shared-kernel';

export interface OrderItem {
  id: string;
  title: string;
  status: 'PAID' | 'PENDING';
  amount: number;
}

@Component({
  selector: 'app-orders-list',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './orders-list.component.html',
  styleUrl: './orders-list.component.scss',
})
export class OrdersListComponent {
  readonly ctx = inject(MfeContextService);

  readonly orders: OrderItem[] = [
    { id: 'ORD-9001', title: 'Enterprise Cloud License', status: 'PAID', amount: 4200 },
    { id: 'ORD-9002', title: 'Dedicated Support Add-on', status: 'PENDING', amount: 1150 },
    { id: 'ORD-9003', title: 'Multi-Region Cluster Pack', status: 'PAID', amount: 2890 },
  ];
}
