import { Pipe, PipeTransform } from '@angular/core';

import { Employee } from '../models/employee.model';

@Pipe({
  name: 'employeeFilter',
  standalone: true,
})
export class EmployeeFilterPipe implements PipeTransform {
  transform(
    employees: Employee[],
    searchTerm: string,
    department: string,
  ): Employee[] {
    if (!employees?.length) {
      return [];
    }

    const normalizedSearch = searchTerm.trim().toLowerCase();
    const normalizedDepartment = department.trim().toLowerCase();

    return employees.filter((employee) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        employee.name.toLowerCase().includes(normalizedSearch);
      const matchesDepartment =
        normalizedDepartment.length === 0 ||
        employee.department.toLowerCase().includes(normalizedDepartment);

      return matchesSearch && matchesDepartment;
    });
  }
}
