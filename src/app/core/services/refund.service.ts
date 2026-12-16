import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { ApiResponse, CreateRefundRequest, Refund } from '../models/banking.models';

@Injectable({
  providedIn: 'root',
})
export class RefundService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${API_BASE_URL}/refunds`;

  getByPaymentId(paymentId: number): Observable<Refund[]> {
    return this.http
      .get<ApiResponse<Refund[]>>(`${this.baseUrl}/payment/${paymentId}`)
      .pipe(map((res) => res.data));
  }

  create(request: CreateRefundRequest): Observable<ApiResponse<Refund>> {
    return this.http.post<ApiResponse<Refund>>(this.baseUrl, request);
  }
}
