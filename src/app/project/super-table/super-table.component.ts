import { Component, Input, Output, EventEmitter } from '@angular/core';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'superTable',
  standalone: true,
  imports: [CommonModule, TableModule],
  templateUrl: './super-table.component.html',
  styleUrls: ['./super-table.component.scss']
})
export class SuperTableComponent {
  @Input() config!: any;
  @Input() data: any[] = [];

  // EVENTS (BONUS)
  @Output() onPage = new EventEmitter<any>();
  @Output() onSort = new EventEmitter<any>();
  @Output() onFilter = new EventEmitter<any>();
  @Output() onSelectionChange = new EventEmitter<any>();

  selectedRows: any;

  handlePage(event: any) {
    this.onPage.emit(event);
  }

  handleSort(event: any) {
    this.onSort.emit(event);
  }

  handleFilter(event: any) {
    this.onFilter.emit(event);
  }

  handleSelection(event: any) {
    this.onSelectionChange.emit(event);
  }
}