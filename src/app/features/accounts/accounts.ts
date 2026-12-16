import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DialogModule } from 'primeng/dialog';
import { InputNumberModule } from 'primeng/inputnumber';
import { MessageModule } from 'primeng/message';
import { SelectModule } from 'primeng/select';
import { SkeletonModule } from 'primeng/skeleton';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { Account, ApiError, Merchant, Payment, Refund } from '../../core/models/banking.models';
import { AccountService } from '../../core/services/account.service';
import { CustomerService } from '../../core/services/customer.service';
import { MerchantService } from '../../core/services/merchant.service';
import { PaymentService } from '../../core/services/payment.service';
import { RefundService } from '../../core/services/refund.service';

@Component({
  selector: 'app-accounts',
  imports: [
    CurrencyPipe,
    DatePipe,
    ReactiveFormsModule,
    CardModule,
    ButtonModule,
    TagModule,
    SkeletonModule,
    MessageModule,
    TableModule,
    DialogModule,
    SelectModule,
    InputNumberModule,
  ],
  templateUrl: './accounts.html',
  styleUrl: './accounts.scss',
})
export class Accounts implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly messageService = inject(MessageService);
  private readonly customerService = inject(CustomerService);
  private readonly accountService = inject(AccountService);
  private readonly merchantService = inject(MerchantService);
  private readonly paymentService = inject(PaymentService);
  private readonly refundService = inject(RefundService);

  protected readonly selectedCustomer = this.customerService.selectedCustomer;
  protected readonly selectedAccountId = this.accountService.selectedAccountId;
  protected readonly accounts = signal<Account[]>([]);
  protected readonly merchants = signal<Merchant[]>([]);
  protected readonly payments = signal<Payment[]>([]);

  protected readonly loading = signal(false);
  protected readonly loadingPayments = signal(false);
  protected readonly submittingPayment = signal(false);
  protected readonly submittingRefund = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly expandedPaymentKeys = signal<Record<number, boolean>>({});
  protected readonly refundsByPayment = signal<Record<number, Refund[]>>({});
  protected readonly loadingRefundsFor = signal<Record<number, boolean>>({});

  protected readonly paymentDialogVisible = signal(false);
  protected readonly refundDialogVisible = signal(false);
  protected readonly activeRefundPayment = signal<Payment | null>(null);

  protected readonly selectedAccount = computed(
    () => this.accounts().find((a) => a.id === this.selectedAccountId()) ?? null
  );

  protected readonly accountOptions = computed(() =>
    this.accounts().map((a) => ({
      ...a,
      label: `${a.accountNumber} ($${a.balance.toFixed(2)})`,
    }))
  );

  protected readonly paymentForm = this.fb.nonNullable.group({
    accountId: [0, [Validators.required, Validators.min(1)]],
    merchantId: [0, [Validators.required, Validators.min(1)]],
    amount: [0, [Validators.required, Validators.min(0.01)]],
  });

  protected readonly refundForm = this.fb.nonNullable.group({
    amount: [0, [Validators.required, Validators.min(0.01)]],
  });

  constructor() {
    effect(() => {
      const customerId = this.customerService.selectedCustomerId();
      if (customerId === null) {
        this.accounts.set([]);
        this.payments.set([]);
        this.accountService.selectAccount(null);
        return;
      }
      this.loadAccounts(customerId);
    });

    effect(() => {
      const accountId = this.selectedAccountId();
      if (accountId === null) {
        this.payments.set([]);
        return;
      }
      this.loadPayments(accountId);
    });
  }

  ngOnInit(): void {
    this.merchantService.getAll().subscribe({
      next: (list) => this.merchants.set(list),
      error: () =>
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar los comercios.',
        }),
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

  protected goToMovements(account: Account, event: Event): void {
    event.stopPropagation();
    this.accountService.selectAccount(account.id);
    this.router.navigate(['/movements'], { queryParams: { accountId: account.id } });
  }

  protected openPaymentDialog(account?: Account, event?: Event): void {
    event?.stopPropagation();
    const defaultAccountId =
      account?.id ?? this.selectedAccountId() ?? this.accounts()[0]?.id ?? 0;
    const defaultMerchantId = this.merchants()[0]?.id ?? 0;

    this.paymentForm.reset({
      accountId: defaultAccountId,
      merchantId: defaultMerchantId,
      amount: 0,
    });
    this.paymentDialogVisible.set(true);
  }

  protected get paymentAccountBalance(): number {
    const accountId = this.paymentForm.controls.accountId.value;
    return this.accounts().find((a) => a.id === accountId)?.balance ?? 0;
  }

  protected get hasInsufficientBalance(): boolean {
    const amount = this.paymentForm.controls.amount.value;
    return amount > 0 && amount > this.paymentAccountBalance;
  }

  protected submitPayment(): void {
    if (this.paymentForm.invalid || this.hasInsufficientBalance) {
      this.paymentForm.markAllAsTouched();
      return;
    }

    const payload = this.paymentForm.getRawValue();
    this.submittingPayment.set(true);

    this.paymentService.create(payload).subscribe({
      next: (res) => {
        this.submittingPayment.set(false);
        this.paymentDialogVisible.set(false);
        this.messageService.add({
          severity: 'success',
          summary: 'Pago realizado',
          detail: res.message || 'Pago registrado correctamente.',
        });
        this.accountService.selectAccount(payload.accountId);
        this.refresh();
        this.loadPayments(payload.accountId);
      },
      error: (err: HttpErrorResponse) => {
        this.submittingPayment.set(false);
        this.showApiError(err, 'No se pudo registrar el pago.');
      },
    });
  }

  protected togglePaymentRow(payment: Payment): void {
    const current = { ...this.expandedPaymentKeys() };
    const willExpand = !current[payment.id];

    if (willExpand) {
      current[payment.id] = true;
      this.expandedPaymentKeys.set(current);
      this.loadRefunds(payment.id);
    } else {
      delete current[payment.id];
      this.expandedPaymentKeys.set(current);
    }
  }

  protected openRefundDialog(payment: Payment): void {
    this.activeRefundPayment.set(payment);
    this.refundForm.reset({ amount: 0 });
    this.refundDialogVisible.set(true);

    if (!this.refundsByPayment()[payment.id]) {
      this.loadRefunds(payment.id);
    }
  }

  protected getRefundedTotal(paymentId: number): number {
    const list = this.refundsByPayment()[paymentId] ?? [];
    return list.reduce((sum, r) => sum + r.amount, 0);
  }

  protected getRemainingRefundable(payment: Payment): number {
    return Math.max(0, Number((payment.amount - this.getRefundedTotal(payment.id)).toFixed(2)));
  }

  protected get exceedsRefundLimit(): boolean {
    const payment = this.activeRefundPayment();
    if (!payment) return false;
    return this.refundForm.controls.amount.value > this.getRemainingRefundable(payment);
  }

  protected submitRefund(): void {
    const payment = this.activeRefundPayment();
    if (!payment || this.refundForm.invalid || this.exceedsRefundLimit) {
      this.refundForm.markAllAsTouched();
      return;
    }

    const amount = this.refundForm.controls.amount.value;
    this.submittingRefund.set(true);

    this.refundService.create({ paymentId: payment.id, amount }).subscribe({
      next: (res) => {
        this.submittingRefund.set(false);
        this.refundDialogVisible.set(false);
        this.messageService.add({
          severity: 'success',
          summary: 'Devolución registrada',
          detail: res.message || 'Devolución registrada con éxito.',
        });
        this.refresh();
        this.loadRefunds(payment.id);
      },
      error: (err: HttpErrorResponse) => {
        this.submittingRefund.set(false);
        this.showApiError(err, 'No se pudo registrar la devolución.');
      },
    });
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

  private loadPayments(accountId: number): void {
    this.loadingPayments.set(true);
    this.expandedPaymentKeys.set({});

    this.paymentService.getByAccountId(accountId).subscribe({
      next: (list) => {
        this.payments.set(list);
        this.loadingPayments.set(false);
      },
      error: () => {
        this.payments.set([]);
        this.loadingPayments.set(false);
      },
    });
  }

  private loadRefunds(paymentId: number): void {
    this.loadingRefundsFor.update((state) => ({ ...state, [paymentId]: true }));

    this.refundService.getByPaymentId(paymentId).subscribe({
      next: (list) => {
        this.refundsByPayment.update((state) => ({ ...state, [paymentId]: list }));
        this.loadingRefundsFor.update((state) => ({ ...state, [paymentId]: false }));
      },
      error: () => {
        this.loadingRefundsFor.update((state) => ({ ...state, [paymentId]: false }));
      },
    });
  }

  private showApiError(err: HttpErrorResponse, fallback: string): void {
    const apiError = err.error as Partial<ApiError> | undefined;
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: apiError?.message || fallback,
    });
  }
}
