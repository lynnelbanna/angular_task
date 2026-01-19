import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeListComponent } from '../../components/employee-list/employee-list';
import { EmployeeFormComponent } from '../../components/employee-form/employee-form.component';
import { EmployeeService } from '../../../../core/employee.service';
import { Employee } from '../../../../core/models/employee.model';
import { SkillSearchComponent } from '../../components/skill-search/skill-search';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, EmployeeFormComponent, EmployeeListComponent, SkillSearchComponent],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {
  employees: Employee[] = [];
  results: Employee[] = [];
  selectedSkills: string[] = [];

  // Toast
  showToast = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';

  constructor(private employeeService: EmployeeService) {
    this.employeeService.employees$.subscribe((list: Employee[]) => {
      this.employees = list;
      if (this.selectedSkills.length === 0) this.results = list;
    });
  }

  // Stats
  get totalEmployees(): number {
    return this.employees.length;
  }

  get uniqueSkillsCount(): number {
    const skills = this.employees.flatMap(e => e.skills || []);
    const unique = new Set(skills.map(s => s.toLowerCase()));
    return unique.size;
  }

  get averageSkills(): string {
    if (!this.employees.length) return '0.0';

    const total = this.employees.reduce(
      (sum, e) => sum + (e.skills?.length || 0),
      0
    );

    return (total / this.employees.length).toFixed(1);
  }

  // Search (from SkillSearchComponent)
  onSearchChange(event: { skills: string[]; results: Employee[] }) {
    this.selectedSkills = event.skills;
    this.results = event.results;
  }

  // Delete
  async onDeleteEmployee(id: number) {
    await this.employeeService.deleteEmployee(id);
  }

  async handleDelete(id: number) {
    await this.employeeService.deleteEmployee(id);
  }

  /**
   * Call this when an employee is saved successfully.
   * (Example: wire it to (saved)="onSaveEmployee()" from your form component)
   */
  onSaveEmployee() {
    this.showSuccessToast('Employee saved successfully! 🎉');
  }

  // Toast helpers
  showSuccessToast(message: string) {
    this.toastMessage = message;
    this.toastType = 'success';
    this.showToast = true;

    setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }

  showErrorToast(message: string) {
    this.toastMessage = message;
    this.toastType = 'error';
    this.showToast = true;

    setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }

  closeToast() {
    this.showToast = false;
  }
}
