import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-payments-page',
  imports: [CardModule],
  template: `
    <p-card header="Pagos y Devoluciones" subheader="Realiza pagos hacia comercios y gestiona devoluciones totales o parciales">
      <p>TODO</p>
    </p-card>
  `
})
export class PaymentsPage {}
