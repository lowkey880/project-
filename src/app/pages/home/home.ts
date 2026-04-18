import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { VehicleService } from '../../core/services/vehicle.service';
import { ToastService } from '../../core/services/toast.service';
import { Vehicle } from '../../shared/interfaces/models';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  featured: Vehicle[] = [];
  isLoading = true;
  skeletons = Array(6);

  stats = [
    { value: '50+',  label: 'Премиальных авто' },
    { value: '500+', label: 'Довольных клиентов' },
    { value: '5',    label: 'Брендов' },
    { value: '100%', label: 'Незабываемых впечатлений' },
  ];

  brands = [
    { name: 'BMW',              emoji: '🚗', route: '/cars',        query: 'BMW' },
    { name: 'Porsche',          emoji: '🏎️', route: '/cars',        query: 'Porsche' },
    { name: 'Mercedes',         emoji: '🚘', route: '/cars',        query: 'Mercedes' },
    { name: 'Ducati',           emoji: '🏍️', route: '/motorcycles', query: 'Ducati' },
    { name: 'Harley-Davidson',  emoji: '🛵', route: '/motorcycles', query: 'Harley-Davidson' },
  ];

  constructor(
    private vehicleService: VehicleService,
    private toast: ToastService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.vehicleService.getAll().subscribe({
      next: data => {
        this.featured = data.slice(0, 6);
        this.isLoading = false;
      },
      error: () => {
        this.toast.error('Не удалось загрузить каталог');
        this.isLoading = false;
      },
    });
  }

  goToBrand(brand: { route: string; query: string }): void {
    this.router.navigate([brand.route], { queryParams: { brand: brand.query } });
  }
}
