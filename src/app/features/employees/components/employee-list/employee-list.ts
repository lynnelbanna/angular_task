import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../../../../core/models/employee.model';



@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrls: ['./employee-list.css'],
})
export class EmployeeListComponent {
  @Input() employees: Employee[] = [];

  @Output() delete = new EventEmitter<number>(); // ✅ number

  onDelete(id?: number) {
    if (id == null) return;
    this.delete.emit(id);
  }
}
