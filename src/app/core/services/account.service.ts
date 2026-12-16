import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { Account, ApiResponse } from '../models/banking.models';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${API_BASE_URL}/accounts`;

  readonly selectedAccountId = signal<number | null>(null);

  getByCustomerId(customerId: number): Observable<Account[]> {
    const params = new HttpParams().set('customerId', customerId);
    return this.http
      .get<ApiResponse<Account[]>>(this.baseUrl, { params })
      .pipe(map((res) => res.data));
  }

  getById(id: number): Observable<Account> {
    return this.http
      .get<ApiResponse<Account>>(`${this.baseUrl}/${id}`)
      .pipe(map((res) => res.data));
  }

  selectAccount(accountId: number | null): void {
    this.selectedAccountId.set(accountId);
  }
}
