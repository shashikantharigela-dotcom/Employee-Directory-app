# Employee Directory App

Standalone Angular 17 employee directory with full CRUD pages, routing, shared service, custom pipe, and reusable UI component.

## Implemented Features

- Employee list page with responsive table
- Search by name and filter by department using custom `employeeFilter` pipe
- Add and Edit pages using reactive forms and validations:
  - name required
  - email valid format
  - salary minimum value of 1
- Employee detail page
- Delete employee with browser confirmation step
- Shared `EmployeeService` with HttpClient methods (GET, POST, PUT, DELETE)
- Reusable `DepartmentBadgeComponent`

## Routes

- `/employees` → list page
- `/employees/add` → add page
- `/employees/edit/:id` → edit page
- `/employees/:id` → detail page

## Run with Mock REST API (json-server)

1. Start mock API from project root:

   `npx json-server --watch db.json --port 3000`

2. Start Angular app:

   `npm start`

3. Open:

   `http://localhost:4200`
