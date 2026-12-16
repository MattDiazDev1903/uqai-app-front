import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { CreateRefundRequest, Refund } from '../models/banking.models';

@Injectable({
  providedIn: 'root',
})
export class RefundService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${API_BASE_URL}/refunds`;

  getByPaymentId(paymentId: number): Observable<Refund[]> {
    const params = new HttpParams().set('paymentId', paymentId);
    return this.http.get<Refund[]>(this.baseUrl, { params });
  }

  create(request: CreateRefundRequest): Observable<Refund> {
    return this.http.post<Refund>(this.baseUrl, request);
  }
}
