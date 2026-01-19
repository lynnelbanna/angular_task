import { Injectable } from '@angular/core';
import { openDB, DBSchema, IDBPDatabase } from 'idb';
import { Employee } from './models/employee.model';

interface EmployeeDB extends DBSchema {
  employees: {
    key: number;
    value: Employee;
  };
}

@Injectable({
  providedIn: 'root'
})
export class IndexedDbService {
  private dbPromise: Promise<IDBPDatabase<EmployeeDB>>;

  constructor() {
    this.dbPromise = openDB<EmployeeDB>('employee_db', 1, {
     upgrade(db) {
  if (!db.objectStoreNames.contains('employees')) {
    db.createObjectStore('employees', {
      keyPath: 'id',
      autoIncrement: true,
    });
  }
}

    });
  }

  async addEmployee(employee: Employee): Promise<void> {
    const db = await this.dbPromise;
    await db.add('employees', employee);
  }

  async getAllEmployees(): Promise<Employee[]> {
    const db = await this.dbPromise;
    return db.getAll('employees');
  }
  
async deleteEmployee(id: number): Promise<void> {
  const db = await this.dbPromise;
  await db.delete('employees', id);
}



}
