import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { Customer } from '../models/banking.models';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${API_BASE_URL}/customers`;

  readonly customers = signal<Customer[]>([]);
  readonly selectedCustomerId = signal<number | null>(null);
  readonly selectedCustomer = computed(
    () => this.customers().find((c) => c.id === this.selectedCustomerId()) ?? null
  );

  getAll(): Observable<Customer[]> {
    return this.http.get<Customer[]>(this.baseUrl).pipe(
      tap((list) => {
        this.customers.set(list);
        if (this.selectedCustomerId() === null && list.length > 0) {
          this.selectedCustomerId.set(list[0].id);
        }
      })
    );
  }

  getById(id: number): Observable<Customer> {
    return this.http.get<Customer>(`${this.baseUrl}/${id}`);
  }

  selectCustomer(customerId: number | null): void {
    this.selectedCustomerId.set(customerId);
    console.log("id cliente seleccionado" + customerId);
  }
}
