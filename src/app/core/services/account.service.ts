import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { Account } from '../models/banking.models';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${API_BASE_URL}/accounts`;

  readonly selectedAccountId = signal<number | null>(null);

  getByCustomerId(customerId: number): Observable<Account[]> {
    const params = new HttpParams().set('customerId', customerId);
    return this.http.get<Account[]>(this.baseUrl, { params });
  }

  getById(id: number): Observable<Account> {
    return this.http.get<Account>(`${this.baseUrl}/${id}`);
  }

  selectAccount(accountId: number | null): void {
    this.selectedAccountId.set(accountId);
  }
}
