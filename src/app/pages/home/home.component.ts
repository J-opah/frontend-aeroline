import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TestService } from '../../services/test.service';
import { ModalChairsComponent } from '../../components/modal-chairs/modal-chairs.component';

interface Flight {
  id: number;
  num: string;
  orig: string;
  dest: string;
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
  // Test service properties
  testResult: any = null;
  isLoading = false;

  // Flight management properties
  records: Flight[] = [
    {
      id: 1,
      num: 'AV-001',
      orig: 'GRU - São Paulo',
      dest: 'CDG - Paris',
      status: 'Ativo',
    },
    {
      id: 2,
      num: 'AV-002',
      orig: 'GIG - Rio de Janeiro',
      dest: 'JFK - Nova York',
      status: 'Ativo',
    },
    {
      id: 3,
      num: 'AV-003',
      orig: 'BSB - Brasília',
      dest: 'LHR - Londres',
      status: 'Pendente',
    },
    {
      id: 4,
      num: 'AV-004',
      orig: 'SSA - Salvador',
      dest: 'LIS - Lisboa',
      status: 'Inativo',
    },
    {
      id: 4,
      num: 'AV-004',
      orig: 'SSA - Salvador',
      dest: 'LIS - Lisboa',
      status: 'Inativo',
    },
    {
      id: 4,
      num: 'AV-004',
      orig: 'SSA - Salvador',
      dest: 'LIS - Lisboa',
      status: 'Inativo',
    },
    {
      id: 4,
      num: 'AV-004',
      orig: 'SSA - Salvador',
      dest: 'LIS - Lisboa',
      status: 'Inativo',
    },
  ];

  filteredRecords: Flight[] = [];
  searchQuery = '';
  nextId = 5;

  // Modal states
  showCreateModal = false;
  showEditModal = false;
  showDeleteModal = false;
  showChairsModal = false;

  // Form data
  currentFlight: Flight = {
    id: 0,
    num: '',
    orig: '',
    dest: '',
    status: 'Ativo',
  };

  deleteFlightId: number | null = null;

  constructor(private testService: TestService) {}

  ngOnInit(): void {
    this.filteredRecords = [...this.records];
  }

  // Test service methods
  testHelloService(): void {
    this.isLoading = true;
    this.testService.getHello().subscribe({
      next: (response) => {
        this.testResult = response;
        this.isLoading = false;
      },
      error: (error) => {
        this.testResult = {
          error: 'Error al llamar el servicio',
          details: error,
        };
        this.isLoading = false;
      },
    });
  }

  // Flight management methods
  onSearch(): void {
    const query = this.searchQuery.toLowerCase();
    this.filteredRecords = this.records.filter(
      (record) =>
        record.num.toLowerCase().includes(query) ||
        record.orig.toLowerCase().includes(query) ||
        record.dest.toLowerCase().includes(query)
    );
  }

  openCreateModal(): void {
    this.currentFlight = {
      id: 0,
      num: '',
      orig: '',
      dest: '',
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
    if (
      !this.currentFlight.num.trim() ||
      !this.currentFlight.orig.trim() ||
      !this.currentFlight.dest.trim()
    ) {
      return;
    }

    if (this.showEditModal) {
      // Edit existing flight
      const index = this.records.findIndex((r) => r.id === this.currentFlight.id);
      if (index !== -1) {
        this.records[index] = { ...this.currentFlight };
      }
    } else {
      // Create new flight
      this.records.push({
        ...this.currentFlight,
        id: this.nextId++,
      });
    }

    this.filteredRecords = [...this.records];
    this.onSearch(); // Reapply search filter
    this.closeModals();
  }

  openDeleteModal(flightId: number): void {
    this.deleteFlightId = flightId;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (this.deleteFlightId !== null) {
      this.records = this.records.filter((r) => r.id !== this.deleteFlightId);
      this.filteredRecords = [...this.records];
      this.onSearch(); // Reapply search filter
    }
    this.closeModals();
  }

  // Computed properties for statistics
  get totalFlights(): number {
    return this.records.length;
  }

  get activeFlights(): number {
    return this.records.filter((r) => r.status === 'Ativo').length;
  }

  get pendingFlights(): number {
    return this.records.filter((r) => r.status === 'Pendente').length;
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
}
