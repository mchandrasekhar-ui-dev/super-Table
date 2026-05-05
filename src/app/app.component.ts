import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SuperTableColumn } from './project/super-table/super-table-types';
import { SuperTableComponent } from './project/super-table';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'interview';
    mode = 'basic';

  tableConfig: any;
tableData: any[] = [];

  constructor() {
    this.loadMode('basic');
  }

  loadMode(mode: string) {
    this.mode = mode;

    if (mode === 'basic') {
      this.tableConfig = {
        paginator: true,
        columns: [
          { field: 'name', header: 'Name' },
          { field: 'age', header: 'Age' }
        ]
      };
    }

    if (mode === 'advanced') {
      this.tableConfig = {
        paginator: true,
        sortMode: 'multiple',
        selectionMode: 'multiple',
        columns: [
          { field: 'name', header: 'Name', sortable: true, filter: true },
          { field: 'age', header: 'Age', sortable: true }
        ]
      };
    }

    this.tableData = [
      { name: 'John', age: 25 },
      { name: 'David', age: 30 },
      { name: 'Smith', age: 28 }
    ];
  }
}

