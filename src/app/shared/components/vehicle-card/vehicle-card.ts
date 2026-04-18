import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { Vehicle } from '../../interfaces/models';
import { FavoritesService } from '../../../core/services/favorites.service';
import { AuthService } from '../../../core/services/auth.service';
import { OrderService } from '../../../core/services/order.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-vehicle-card',
  standalone: false,
  templateUrl: './vehicle-card.html',
  styleUrl: './vehicle-card.css',
})
export class VehicleCard {
  @Input() vehicle!: Vehicle;
  @Output() favoriteChanged = new EventEmitter<Vehicle>();

  constructor(
    private favorites: FavoritesService,
    private auth: AuthService,
    private orders: OrderService,
    private toast: ToastService,
    private router: Router
  ) {}

  get isFavorite(): boolean {
    return this.favorites.isFavorite(this.vehicle.id);
  }

  toggleFavorite(): void {
    this.favorites.toggle(this.vehicle);
    const msg = this.isFavorite ? 'Добавлено в избранное' : 'Удалено из избранного';
    this.toast.success(msg);
    this.favoriteChanged.emit(this.vehicle);
  }

  openDetail(): void {
    this.router.navigate(['/vehicle', this.vehicle.id]);
  }

  quickOrder(): void {
    if (!this.auth.isLoggedIn()) {
      this.toast.warning('Войдите, чтобы записаться на тест-драйв');
      this.router.navigate(['/login'], { queryParams: { returnUrl: `/vehicle/${this.vehicle.id}` } });
      return;
    }
    this.orders.createOrder({ car_name: this.vehicle.name }).subscribe({
      next: () => this.toast.success(`Заявка на "${this.vehicle.name}" отправлена!`),
      error: () => this.toast.error('Ошибка при создании заявки'),
    });
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);
  }
}
