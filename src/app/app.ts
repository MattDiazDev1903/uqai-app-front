import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { MenubarModule } from 'primeng/menubar';
import { SelectModule } from 'primeng/select';
import { CustomerService } from './core/services/customer.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, MenubarModule, SelectModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private readonly customerService = inject(CustomerService);

  protected readonly title = signal('uqai-app-front');
  protected readonly loadingCustomers = signal(false);
  protected readonly customers = this.customerService.customers;
  protected readonly selectedCustomerId = this.customerService.selectedCustomerId;

  protected readonly menuItems: MenuItem[] = [
    { label: 'Cuentas', icon: 'pi pi-wallet', routerLink: '/accounts' },
    { label: 'Pagos y Devoluciones', icon: 'pi pi-credit-card', routerLink: '/payments' },
    { label: 'Movimientos', icon: 'pi pi-list', routerLink: '/movements' },
  ];

  ngOnInit(): void {
    this.loadCustomers();
  }

  protected onCustomerChange(customerId: number | null): void {
    this.customerService.selectCustomer(customerId);
  }

  private loadCustomers(): void {
    this.loadingCustomers.set(true);
    this.customerService.getAll().subscribe({
      next: () => this.loadingCustomers.set(false),
      error: () => this.loadingCustomers.set(false),
    });
  }
}
