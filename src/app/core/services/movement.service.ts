import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { Movement } from '../models/banking.models';

@Injectable({
  providedIn: 'root',
})
export class MovementService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${API_BASE_URL}/movements`;

  getByAccountId(accountId: number): Observable<Movement[]> {
    const params = new HttpParams().set('accountId', accountId);
    return this.http.get<Movement[]>(this.baseUrl, { params });
  }
}
