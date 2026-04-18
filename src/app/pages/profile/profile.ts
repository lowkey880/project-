import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';
import { ReviewService } from '../../core/services/review.service';
import { FavoritesService } from '../../core/services/favorites.service';
import { ToastService } from '../../core/services/toast.service';
import { Order, Review } from '../../shared/interfaces/models';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  username = '';
  orders: Order[] = [];
  reviews: Review[] = [];
  favCount = 0;
  favTotalPrice = 0;
  isLoadingOrders = true;
  isLoadingReviews = true;
  vipStatus: { label: string; color: string } = { label: 'Bronze', color: '#cd7f32' };

  constructor(
    private auth: AuthService,
    private orderService: OrderService,
    private reviewService: ReviewService,
    private favorites: FavoritesService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.username = this.auth.getUsername();

    this.favorites.favorites$.subscribe(favs => {
      this.favCount = favs.length;
      this.favTotalPrice = favs.reduce((sum, v) => sum + v.price, 0);
      this.vipStatus = this.auth.getVipStatus(this.favTotalPrice);
    });

    this.orderService.getMyOrders().subscribe({
      next: data => {
        this.orders = data
          .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
          .slice(0, 5);
        this.isLoadingOrders = false;
      },
      error: () => { this.isLoadingOrders = false; },
    });

    this.reviewService.getReviews().subscribe({
      next: data => {
        this.reviews = data.slice(0, 3);
        this.isLoadingReviews = false;
      },
      error: () => { this.isLoadingReviews = false; },
    });
  }

  logout(): void {
    this.auth.logout();
    this.toast.success('Вы вышли из аккаунта');
  }

  get pendingCount(): number {
    return this.orders.filter(o => o.status === 'pending').length;
  }

  statusLabel(status: string): string {
    const map: Record<string, string> = {
      pending: 'Ожидает', confirmed: 'Подтверждена', cancelled: 'Отменена',
    };
    return map[status] ?? status;
  }

  formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString('ru-RU', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency', currency: 'USD', maximumFractionDigits: 0,
    }).format(price);
  }

  ratingStars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }
}
