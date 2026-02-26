import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { EmployeeService } from '../../services/employee.service';
import { EmployeePayload } from '../../models/employee.model';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.scss',
})
export class EmployeeFormComponent implements OnInit {
  readonly form = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    department: ['', [Validators.required]],
    role: ['', [Validators.required]],
    salary: [0, [Validators.required, Validators.min(1)]],
  });

  employeeId: number | null = null;
  submitted = false;
  loading = false;
  errorMessage = '';

  get isEditMode(): boolean {
    return this.employeeId !== null;
  }

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly employeeService: EmployeeService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) {
      return;
    }

    this.employeeId = Number(idParam);
    this.loading = true;

    this.employeeService.getEmployeeById(this.employeeId).subscribe({
      next: (employee) => {
        this.form.setValue({
          name: employee.name,
          email: employee.email,
          department: employee.department,
          role: employee.role,
          salary: employee.salary,
        });
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load employee.';
        this.loading = false;
      },
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMessage = '';
    const payload: EmployeePayload = this.form.getRawValue();

    if (this.isEditMode && this.employeeId !== null) {
      this.employeeService.updateEmployee(this.employeeId, payload).subscribe({
        next: () => {
          this.router.navigate(['/employees']);
        },
        error: () => {
          this.errorMessage = 'Failed to update employee.';
        },
      });
      return;
    }

    this.employeeService.addEmployee(payload).subscribe({
      next: () => {
        this.router.navigate(['/employees']);
      },
      error: () => {
        this.errorMessage = 'Failed to add employee.';
      },
    });
  }
}
