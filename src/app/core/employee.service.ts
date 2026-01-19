import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Employee } from './models/employee.model';
import { IndexedDbService } from './indexeddb.service';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private employeesSubject = new BehaviorSubject<Employee[]>([]);
  employees$ = this.employeesSubject.asObservable();

  constructor(private db: IndexedDbService) {
    this.loadEmployees();
  }

 async loadEmployees() {
  const employees = await this.db.getAllEmployees();
  this.employeesSubject.next(employees);
}


  async addEmployee(name: string, skills: string[]) {
  const employee: Employee = {
  id1: crypto.randomUUID(),
  name: name.trim(),
  skills: skills.map(s => s.trim().toLowerCase()),
  createdAt: Date.now()
};


    await this.db.addEmployee(employee);
    await this.loadEmployees();
  }


  getEmployeesSnapshot() {
    return this.employeesSubject.getValue();
  }
async deleteEmployee(id: number) {
  await this.db.deleteEmployee(id);
  await this.loadEmployees(); // ✅ reload from IndexedDB so UI updates
}




}
