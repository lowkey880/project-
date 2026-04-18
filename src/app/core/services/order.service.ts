import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order, OrderCreatePayload } from '../../shared/interfaces/models';

const API = 'http://localhost:8000';

@Injectable({ providedIn: 'root' })
export class OrderService {
  constructor(private http: HttpClient) {}

  getMyOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${API}/api/orders/`);
  }

  createOrder(payload: OrderCreatePayload): Observable<Order> {
    return this.http.post<Order>(`${API}/api/orders/`, payload);
  }

  // Бэкенд не имеет PATCH — отправляем PUT со статусом cancelled
  cancelOrder(id: number, carName: string): Observable<Order> {
    return this.http.put<Order>(`${API}/api/orders/${id}/`, {
      car_name: carName,
      status: 'cancelled',
    });
  }
}
