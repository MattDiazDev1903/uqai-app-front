import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { Merchant } from '../models/banking.models';

@Injectable({
  providedIn: 'root',
})
export class MerchantService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${API_BASE_URL}/merchants`;

  getAll(): Observable<Merchant[]> {
    return this.http.get<Merchant[]>(this.baseUrl);
  }
}
