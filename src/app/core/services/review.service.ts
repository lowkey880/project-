import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Review, ReviewCreatePayload } from '../../shared/interfaces/models';

const API = 'http://localhost:8000';

@Injectable({ providedIn: 'root' })
export class ReviewService {
  constructor(private http: HttpClient) {}

  getReviews(): Observable<Review[]> {
    return this.http.get<Review[]>(`${API}/api/reviews/`);
  }

  getReviewsForCar(carName: string): Observable<Review[]> {
    return this.http.get<Review[]>(`${API}/api/reviews/?car_name=${encodeURIComponent(carName)}`);
  }

  createReview(payload: ReviewCreatePayload): Observable<Review> {
    return this.http.post<Review>(`${API}/api/reviews/`, payload);
  }
}
