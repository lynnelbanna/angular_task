import { Component, EventEmitter, Output } from '@angular/core';
import { EmployeeService } from '../../../../core/employee.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-form.html',
  styleUrls: ['./employee-form.css']
})


export class EmployeeFormComponent {
  name = '';
  skillInput = '';
  skills: string[] = [];
  error = '';

  @Output() added = new EventEmitter<void>();

  constructor(private employeeService: EmployeeService) {}


  addSkillFromInput() {
    const raw = this.skillInput.trim();
    if (!raw) return;

    const normalized = raw.toLowerCase();

    if (!this.skills.includes(normalized)) {
      this.skills.push(normalized);
    }

    this.skillInput = '';
  }

  removeSkill(skill: string) {
    this.skills = this.skills.filter(s => s !== skill);
  }

  async submit() {
    this.error = '';

    const cleanName = this.name.trim();
    if (!cleanName) {
      this.error = 'Please enter an employee name.';
      return;
    }

    if (this.skills.length === 0) {
      this.error = 'Please add at least one skill.';
      return;
    }

    await this.employeeService.addEmployee(cleanName, this.skills);

    // reset
    this.name = '';
    this.skillInput = '';
    this.skills = [];
    this.added.emit();
  }
}
