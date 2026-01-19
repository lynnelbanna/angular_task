import { Component, EventEmitter, Output, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../../../core/models/employee.model';



@Component({
  selector: 'app-skill-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './skill-search.html',
  styleUrls: ['./skill-search.css'],
})
export class SkillSearchComponent {
  @Input() employees: Employee[] = [];

  skillInput = '';
  selectedSkills: string[] = [];

  @Output() searchChange = new EventEmitter<{ skills: string[]; results: Employee[] }>();

  addSkill() {
    const raw = this.skillInput.trim().toLowerCase();
    if (!raw) return;
    if (!this.selectedSkills.includes(raw)) this.selectedSkills.push(raw);
    this.skillInput = '';
    this.emitResults();
  }

  removeSkill(skill: string) {
    this.selectedSkills = this.selectedSkills.filter(s => s !== skill);
    this.emitResults();
  }

  private emitResults() {
    const results =
      this.selectedSkills.length === 0
        ? this.employees
        : this.employees.filter(e =>
            this.selectedSkills.every(s => e.skills.map(x => x.toLowerCase()).includes(s))
          );

    this.searchChange.emit({ skills: this.selectedSkills, results });
  }
}
