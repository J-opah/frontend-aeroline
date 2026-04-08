import { Component, OnInit, Signal, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ModalChairsComponent } from '../../components/modal-chairs/modal-chairs.component';
import { FlightsService } from '../../services/flights.service';
import { LoginService } from '../../services/login.service';
import { catchError, EMPTY, finalize, tap } from 'rxjs';

export interface Flight {
  id: number;
  seat: string;
  num?: string;
  entrada: number;
  saida: number;
  orig?: string;
  dest?: string;
  status: 'Ativo' | 'Inativo' | 'Pendente';
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalChairsComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  formatNumber(num: number, size: number = 3): string {
    return num.toString().padStart(size, '0');
  }

  // Test service properties
  testResult: any = null;
  isLoading = false;

  // Flight management properties
  records: Flight[] = [];

  occupied = signal<Set<string>>(new Set());
  //hora volumen max
  hourMaxVolume = signal<number | null>(null);

  filteredRecords: Flight[] = [];
  searchQuery = '';

  // Modal states
  showCreateModal = false;
  showEditModal = false;
  showDeleteModal = false;
  showChairsModal = false;

  cols = ['A', 'B', 'C', 'D', 'E', 'F'];
  seats: string[] = [];

  // Form data
  currentFlight: Flight = {
    id: 0,
    seat: '',
    num: '',
    orig: '',
    dest: '',
    entrada: 0,
    saida: 0,
    status: 'Ativo',
  };

  deleteFlightId: number | null = null;

  public username = '';

  constructor(
    private loginService: LoginService,
    private flightsService: FlightsService
  ) {
    this.loginService.credentials$.subscribe((credentials) => {
      if (credentials.username && credentials.password) {
        this.username = credentials.username;
      }
    });
  }

  ngOnInit(): void {
    this.flightsService.getFlights().subscribe({
      next: (flights) => {
        this.buildRows(1, 15);

        this.seats = this.seats.filter((s) => !flights.some((f) => f.seat === s));

        this.transformFlightStatuses(flights);

        this.records = [...flights];
        console.log('Flights fetched successfully:', this.records);
        this.filteredRecords = [...this.records];

        this.updateOccupiedSeats(this.records);
      },
      error: (error) => {
        console.error('Error fetching flights:', error);
      },
    });
  }

  buildRows(start: number, end: number) {
    for (let row = start; row <= end; row++) {
      for (let col of this.cols) {
        this.seats.push(`${row}${col}`);
      }
    }
  }

  transformFlightStatuses(flights: Flight[]) {
    flights.forEach((flight: Flight) => {
      const status = flight.status?.trim().toLowerCase();
      switch (status) {
        case 'ativo':
          flight.status = 'Ativo';
          break;
        case 'inativo':
          flight.status = 'Inativo';
          break;
        case 'pendente':
          flight.status = 'Pendente';
          break;
        default:
          flight.status = 'Inativo';
      }
    });
  }

  // Flight management methods
  onSearch(): void {
    const query = this.searchQuery.toLowerCase();
    this.filteredRecords = this.records.filter(
      (record) =>
        (record.num && record.num.toLowerCase().includes(query)) ||
        record.seat.toLowerCase().includes(query) ||
        (record.orig && record.orig.toLowerCase().includes(query)) ||
        (record.dest && record.dest.toLowerCase().includes(query))
    );
  }

  openCreateModal(): void {
    this.currentFlight = {
      id: this.records.length > 0 ? Math.max(...this.records.map((r) => r.id)) + 1 : 1,
      seat: '',
      num: '',
      orig: '',
      dest: '',
      entrada: 0,
      saida: 0,
      status: 'Ativo',
    };
    this.showCreateModal = true;
  }

  openChairsModal(): void {
    this.showChairsModal = true;
  }

  closeChairsModal(): void {
    this.showChairsModal = false;
  }

  openEditModal(flight: Flight): void {
    this.currentFlight = { ...flight };
    this.showEditModal = true;
  }

  closeModals(): void {
    this.showCreateModal = false;
    this.showEditModal = false;
    this.showDeleteModal = false;
  }

  saveFlight(): void {
    if (!this.isValidFlight()) return;

    const payload = this.buildPayload(this.currentFlight);

    this.flightsService
      .createFlight(payload)
      .pipe(
        tap((response) => {
          console.log(this.showEditModal ? 'Flight updated successfully:' : 'Flight created successfully:', response);
        }),
        tap(() => this.upsertRecord()),
        tap(() => this.refreshData()),
        catchError((error) => {
          console.error('Error saving flight:', error);
          return EMPTY;
        }),
        finalize(() => this.closeModals())
      )
      .subscribe();
  }

  private isValidFlight(): boolean {
    const f = this.currentFlight;

    return !!(f.seat?.trim() && f.entrada && f.saida && f.saida > f.entrada && (!f.orig || f.orig.trim()) && (!f.dest || f.dest.trim()));
  }

  private buildPayload(flight: any) {
    return {
      ...flight,
      status: flight.status.trim().toUpperCase(),
      num: `AV-${this.formatNumber(flight.id)}`,
    };
  }

  private upsertRecord(): void {
    const index = this.records.findIndex((r) => r.id === this.currentFlight.id);

    const newRecord = {
      ...this.currentFlight,
      num: `AV-${this.formatNumber(this.currentFlight.id)}`,
      id: this.showEditModal && index !== -1 ? this.currentFlight.id : this.generateId(),
    };

    if (this.showEditModal && index !== -1) {
      this.records[index] = newRecord;
    } else {
      this.records.push(newRecord);
    }
  }

  private generateId(): number {
    return this.records.length > 0 ? Math.max(...this.records.map((r) => r.id)) + 1 : 1;
  }

  private refreshData(): void {
    this.filteredRecords = [...this.records];
    this.onSearch();

    this.seats = this.seats.filter((s) => !this.records.some((f) => f.seat === s));

    this.updateOccupiedSeats(this.records);
  }

  openDeleteModal(flightId: number): void {
    this.deleteFlightId = flightId;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (this.deleteFlightId !== null) {
      this.flightsService.deleteFlight(this.deleteFlightId).subscribe({
        next: () => {
          console.log(`Flight with ID ${this.deleteFlightId} deleted successfully.`);

          this.records = this.records.filter((r) => r.id !== this.deleteFlightId);
          this.filteredRecords = [...this.records];
          this.onSearch(); // Reapply search filter

          this.seats = this.seats.filter((s) => !this.records.some((f) => f.seat === s));
          this.updateOccupiedSeats(this.records);
        },
        error: (error) => {
          console.error(`Error deleting flight with ID ${this.deleteFlightId}:`, error);
        },
      });
    }
    this.closeModals();
  }

  // Computed properties for statistics
  get totalFlights(): number {
    return this.records.length;
  }

  get activeFlights(): number {
    return this.records.filter((r) => r.status.toLowerCase() === 'ativo').length;
  }

  get pendingFlights(): number {
    return this.records.filter((r) => r.status.toLowerCase() === 'pendente').length;
  }

  // Helper method for status styling
  getStatusClass(status: string): string {
    switch (status) {
      case 'Ativo':
        return 'badge-active';
      case 'Inativo':
        return 'badge-inactive';
      case 'Pendente':
        return 'badge-pending';
      default:
        return '';
    }
  }

  updateOccupiedSeats(records: Flight[]) {
    this.calculateMaxOcupiedSeats(records).records.forEach((flight: Flight) => {
      const seat = flight.seat?.trim().toUpperCase();
      this.occupied.update((current) => current.add(seat));
    });
  }

  calculateMaxOcupiedSeats(records: Flight[]): any {
    let entradas: { id: number; in: number; out: number }[] = [];
    let group = [];

    let result: { id: number; in: number; out: number }[] = [];
    let maxOcupied = 0;
    let hour = null;
    let previousGroup = 0;

    records.forEach((flight: Flight) => {
      entradas.push({ id: flight.id, in: flight.entrada, out: flight.saida });
    });

    //revisa todas las horas comenzando por 00:00 hasta 23:00
    for (let i = 0; i <= 23; i++) {
      if (i == 0) {
        //analiza cuantas pessoas tem nessa hora
        const currentGroup: { id: number; in: number; out: number }[] = entradas.filter((e) => e.in === i);
        //guarda ese grupo para no passo seguinte ver se tem gente saindo
        group.push(currentGroup);

        //calcula quantas pessoas tem nessa hora
        maxOcupied = currentGroup.length;
        previousGroup = currentGroup.length;
        hour = i;
        result = [...currentGroup];
      }

      //verifica se tem gente saindo nessa hora
      if (i > 0) {
        const currentGroup: { id: number; in: number; out: number }[] = [
          ...entradas.filter((e) => e.in === i),
          ...group[group.length - 1].filter((e: { out: number }) => e.out !== i),
        ];
        group.push(currentGroup);
        maxOcupied = Math.max(maxOcupied, currentGroup.length);
        if (maxOcupied > previousGroup) {
          previousGroup = maxOcupied;
          result = [...currentGroup];
          hour = i;
        }
      }
    }

    const ids = result.map((e) => e.id);

    if (hour !== null) this.hourMaxVolume.set(hour);

    console.log({ records: records.filter((r) => ids.includes(r.id)), maxOcupied, hour });
    return { records: records.filter((r) => ids.includes(r.id)), maxOcupied, hour };
  }
}
