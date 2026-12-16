import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { ApiResponse, CreatePaymentRequest, Payment } from '../models/banking.models';

@Injectable({
  providedIn: 'root',
})
export class PaymentService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${API_BASE_URL}/payments`;

  getByAccountId(accountId: number): Observable<Payment[]> {
    const params = new HttpParams().set('accountId', accountId);
    return this.http
      .get<ApiResponse<Payment[]>>(this.baseUrl, { params })
      .pipe(map((res) => res.data));
  }

  create(request: CreatePaymentRequest): Observable<ApiResponse<Payment>> {
    return this.http.post<ApiResponse<Payment>>(this.baseUrl, request);
  }
}
