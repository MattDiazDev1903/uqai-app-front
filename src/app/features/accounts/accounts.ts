import { CurrencyPipe } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { MessageModule } from 'primeng/message';
import { SkeletonModule } from 'primeng/skeleton';
import { TagModule } from 'primeng/tag';
import { Account } from '../../core/models/banking.models';
import { AccountService } from '../../core/services/account.service';
import { CustomerService } from '../../core/services/customer.service';

@Component({
  selector: 'app-accounts',
  imports: [CurrencyPipe, CardModule, ButtonModule, TagModule, SkeletonModule, MessageModule],
  templateUrl: './accounts.html',
  styleUrl: './accounts.scss',
})
export class Accounts {
  private readonly customerService = inject(CustomerService);
  private readonly accountService = inject(AccountService);
  private readonly router = inject(Router);

  protected readonly selectedCustomer = this.customerService.selectedCustomer;
  protected readonly selectedAccountId = this.accountService.selectedAccountId;
  protected readonly accounts = signal<Account[]>([]);
  protected readonly loading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  constructor() {
    effect(() => {
      const customerId = this.customerService.selectedCustomerId();
      if (customerId === null) {
        this.accounts.set([]);
        this.accountService.selectAccount(null);
        return;
      }
      this.loadAccounts(customerId);
    });
  }

  protected refresh(): void {
    const customerId = this.customerService.selectedCustomerId();
    if (customerId !== null) {
      this.loadAccounts(customerId);
    }
  }

  protected selectAccount(account: Account): void {
    this.accountService.selectAccount(account.id);
  }

  protected goToPayments(account: Account, event: Event): void {
    event.stopPropagation();
    this.accountService.selectAccount(account.id);
    this.router.navigate(['/payments'], { queryParams: { accountId: account.id } });
  }

  protected goToMovements(account: Account, event: Event): void {
    event.stopPropagation();
    this.accountService.selectAccount(account.id);
    this.router.navigate(['/movements'], { queryParams: { accountId: account.id } });
  }

  private loadAccounts(customerId: number): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.accountService.getByCustomerId(customerId).subscribe({
      next: (list) => {
        this.accounts.set(list);
        const currentSelected = this.selectedAccountId();
        const stillExists = list.some((a) => a.id === currentSelected);
        this.accountService.selectAccount(stillExists ? currentSelected : (list[0]?.id ?? null));
        this.loading.set(false);
      },
      error: () => {
        this.accounts.set([]);
        this.errorMessage.set('No se pudieron cargar las cuentas del cliente.');
        this.loading.set(false);
      },
    });
  }
}
