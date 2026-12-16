import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { ApiResponse, Movement } from '../models/banking.models';

@Injectable({
  providedIn: 'root',
})
export class MovementService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${API_BASE_URL}/movements`;

  getByAccountId(accountId: number): Observable<Movement[]> {
    return this.http
      .get<ApiResponse<Movement[]>>(`${this.baseUrl}/account/${accountId}`)
      .pipe(map((res) => res.data));
  }
}
