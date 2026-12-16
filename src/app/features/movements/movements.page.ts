import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-movements-page',
  imports: [CardModule],
  template: `
    <p-card header="Movimientos de Cuenta" subheader="Historial de operaciones PAGOS o DEVOLUCIONES">
      <p>TODO</p>
    </p-card>
  `
})
export class MovementsPage {}
