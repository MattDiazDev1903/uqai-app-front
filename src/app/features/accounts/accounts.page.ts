import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-accounts-page',
  imports: [CardModule],
  template: `
    <p-card header="Cuentas y Saldos" subheader="Consulta las cuentas del cliente y su saldo disponible">
      <p>TODO</p>
    </p-card>
  `
})
export class AccountsPage {}
