import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { MessageModule } from 'primeng/message';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { Account, Movement } from '../../core/models/banking.models';
import { AccountService } from '../../core/services/account.service';
import { CustomerService } from '../../core/services/customer.service';
import { MovementService } from '../../core/services/movement.service';

@Component({
  selector: 'app-movements',
  imports: [
    CurrencyPipe,
    DatePipe,
    FormsModule,
    CardModule,
    ButtonModule,
    SelectModule,
    TableModule,
    TagModule,
    MessageModule,
  ],
  templateUrl: './movements.html',
  styleUrl: './movements.scss',
})
export class Movements implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly customerService = inject(CustomerService);
  private readonly accountService = inject(AccountService);
  private readonly movementService = inject(MovementService);

  protected readonly selectedCustomer = this.customerService.selectedCustomer;
  protected readonly selectedAccountId = this.accountService.selectedAccountId;
  protected readonly accounts = signal<Account[]>([]);
  protected readonly movements = signal<Movement[]>([]);
  protected readonly loadingAccounts = signal(false);
  protected readonly loadingMovements = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly accountOptions = computed(() =>
    this.accounts().map((a) => ({
      ...a,
      label: `${a.accountNumber} ($${a.balance.toFixed(2)})`,
    }))
  );

  protected readonly selectedAccount = computed(
    () => this.accounts().find((a) => a.id === this.selectedAccountId()) ?? null
  );

  constructor() {
    effect(() => {
      const customerId = this.customerService.selectedCustomerId();
      if (customerId === null) {
        this.accounts.set([]);
        this.movements.set([]);
        this.accountService.selectAccount(null);
        return;
      }
      this.loadAccounts(customerId);
    });

    effect(() => {
      const accountId = this.selectedAccountId();
      if (accountId === null) {
        this.movements.set([]);
        return;
      }
      this.loadMovements(accountId);
    });
  }

  ngOnInit(): void {
    const queryAccountId = Number(this.route.snapshot.queryParamMap.get('accountId'));
    if (queryAccountId > 0) {
      this.accountService.selectAccount(queryAccountId);
    }
  }

  protected onAccountChange(accountId: number | null): void {
    this.accountService.selectAccount(accountId);
  }

  protected refresh(): void {
    const accountId = this.selectedAccountId();
    if (accountId !== null) {
      this.loadMovements(accountId);
    }
  }

  private loadAccounts(customerId: number): void {
    this.loadingAccounts.set(true);
    this.accountService.getByCustomerId(customerId).subscribe({
      next: (list) => {
        this.accounts.set(list);
        const currentSelected = this.selectedAccountId();
        const stillExists = list.some((a) => a.id === currentSelected);
        this.accountService.selectAccount(stillExists ? currentSelected : (list[0]?.id ?? null));
        this.loadingAccounts.set(false);
      },
      error: () => {
        this.accounts.set([]);
        this.loadingAccounts.set(false);
      },
    });
  }

  private loadMovements(accountId: number): void {
    this.loadingMovements.set(true);
    this.errorMessage.set(null);

    this.movementService.getByAccountId(accountId).subscribe({
      next: (list) => {
        this.movements.set(list);
        this.loadingMovements.set(false);
      },
      error: () => {
        this.movements.set([]);
        this.errorMessage.set('No se pudieron cargar los movimientos de la cuenta.');
        this.loadingMovements.set(false);
      },
    });
  }
}
