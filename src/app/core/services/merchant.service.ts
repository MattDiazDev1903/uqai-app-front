import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { ApiResponse, Merchant } from '../models/banking.models';

@Injectable({
  providedIn: 'root',
})
export class MerchantService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${API_BASE_URL}/merchants`;

  getAll(): Observable<Merchant[]> {
    return this.http
      .get<ApiResponse<Merchant[]>>(this.baseUrl)
      .pipe(map((res) => res.data));
  }
}
