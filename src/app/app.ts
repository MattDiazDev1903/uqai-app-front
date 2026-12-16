import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { MenubarModule } from 'primeng/menubar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenubarModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('uqai-app-front');

  protected readonly menuItems: MenuItem[] = [
    { label: 'Cuentas', icon: 'pi pi-wallet', routerLink: '/accounts' },
    { label: 'Pagos y Devoluciones', icon: 'pi pi-credit-card', routerLink: '/payments' },
    { label: 'Movimientos', icon: 'pi pi-list', routerLink: '/movements' }
  ];
}
