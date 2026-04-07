import { Component, AfterViewInit, Output, EventEmitter, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-modal-chairs',
  standalone: true,
  imports: [],
  encapsulation: ViewEncapsulation.None,
  templateUrl: './modal-chairs.component.html',
  styleUrls: ['./modal-chairs.component.scss'],
})
export class ModalChairsComponent implements AfterViewInit {
  @Output() close = new EventEmitter<void>();
  cols = ['A', 'B', 'C', 'D', 'E', 'F'];

  occupied = new Set([
    '1A',
    '1D',
    '2B',
    '2F',
    '3A',
    '3C',
    '4B',
    '4E',
    '5A',
    '5D',
    '5F',
    '6C',
    '6E',
    '7A',
    '7B',
    '8D',
    '8F',
    '9A',
    '9C',
    '9E',
    '10B',
    '10F',
    '11A',
    '11D',
    '12C',
    '12E',
    '13B',
    '13F',
    '14A',
    '14D',
    '15C',
    '15E',
  ]);

  selected: string | null = null;

  ngAfterViewInit(): void {
    this.buildRows('first-class', 1, 3);
    this.buildRows('economy', 4, 15);
  }

  buildRows(containerId: string, rowStart: number, rowEnd: number): void {
    const el = document.getElementById(containerId);
    if (!el) {
      return;
    }

    for (let r = rowStart; r <= rowEnd; r++) {
      const row = document.createElement('div');
      row.className = 'seat-row';

      const rn = document.createElement('div');
      rn.className = 'row-num';
      rn.textContent = String(r);
      row.appendChild(rn);

      this.cols.forEach((c, i) => {
        if (i === 3) {
          const aisle = document.createElement('div');
          aisle.className = 'aisle';
          row.appendChild(aisle);
        }

        const id = `${r}${c}`;
        const seat = document.createElement('div');
        seat.className = 'seat ' + (this.occupied.has(id) ? 'active' : 'empty');
        seat.textContent = id;
        seat.setAttribute('data-id', id);

        if (!this.occupied.has(id)) {
          seat.onclick = () => this.selectSeat(id, seat);
        }

        row.appendChild(seat);
      });

      el.appendChild(row);
    }
  }

  selectSeat(id: string, el: HTMLElement): void {
    if (this.selected) {
      const prev = document.querySelector(`.seat[data-id="${this.selected}"]`);
      if (prev instanceof HTMLElement) {
        prev.className = 'seat empty';
      }
    }

    if (this.selected === id) {
      this.selected = null;
      const label = document.getElementById('sel-label');
      const btnOk = document.getElementById('btn-ok') as HTMLButtonElement | null;
      if (label) {
        label.textContent = 'nenhum';
      }
      if (btnOk) {
        btnOk.disabled = true;
      }
    } else {
      this.selected = id;
      el.className = 'seat selected';
      const label = document.getElementById('sel-label');
      const btnOk = document.getElementById('btn-ok') as HTMLButtonElement | null;
      if (label) {
        label.textContent = id;
      }
      if (btnOk) {
        btnOk.disabled = false;
      }
    }
  }

  confirm(): void {
    if (this.selected) {
      alert(`Assento ${this.selected} confirmado!`);
    }
  }
}
