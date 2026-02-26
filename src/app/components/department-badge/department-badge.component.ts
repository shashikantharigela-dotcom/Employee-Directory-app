import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-department-badge',
  standalone: true,
  templateUrl: './department-badge.component.html',
  styleUrl: './department-badge.component.scss',
})
export class DepartmentBadgeComponent {
  @Input({ required: true }) label = '';
}
