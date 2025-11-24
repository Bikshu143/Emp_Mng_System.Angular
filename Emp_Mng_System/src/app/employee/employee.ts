import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeList } from '../Model/empList.type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee',
  imports: [CommonModule, FormsModule],
  templateUrl: './employee.html',
  styleUrls: ['./employee.css'],
})
export class EmployeeComponent implements OnInit {

  http = inject(HttpClient);
  empList: EmployeeList[] = [];

  // Form fields
  employeeId: number | null = null;
  firstName = '';
  lastName = '';
  contactNumber = '';
  email = '';
  city = '';
  address = '';

  submitted = false; // <-- flag to show errors after submit

  ngOnInit(): void {
    this.getAllEmployees();
  }

  // Get all employees
  getAllEmployees() {
    this.http.get<EmployeeList[]>('https://localhost:7263/api/EmployeeMaster')
      .subscribe(result => {
        this.empList = result;
      });
  }

  // Save or update employee
  saveEmployee() {
    this.submitted = true; // mark form as submitted to show validation errors

    // Basic client-side validation
    if (!this.firstName || !this.lastName || !this.email || !this.contactNumber) {
      return; // stop saving if required fields are empty
    }

    const emp: EmployeeList = {
      employeeId: this.employeeId || 0,
      firstName: this.firstName,
      lastName: this.lastName,
      contactNumber: this.contactNumber,
      email: this.email,
      city: this.city,
      address: this.address
    };

    if (this.employeeId) {
      // Update existing employee
      this.http.put(`https://localhost:7263/api/EmployeeMaster/${this.employeeId}`, emp)
        .subscribe(() => {
          this.resetForm();
          this.getAllEmployees();
        });
    } else {
      // Create new employee
      this.http.post('https://localhost:7263/api/EmployeeMaster', emp)
        .subscribe(() => {
          this.resetForm();
          this.getAllEmployees();
        });
    }
  }

  // Load employee data into form for editing
  editEmployee(emp: EmployeeList) {
    this.employeeId = emp.employeeId!;
    this.firstName = emp.firstName;
    this.lastName = emp.lastName;
    this.contactNumber = emp.contactNumber;
    this.email = emp.email;
    this.city = emp.city;
    this.address = emp.address;
    this.submitted = false; // reset submitted flag when editing
  }

  // Delete employee
  deleteEmployee(emp: EmployeeList) {
    if (!emp.employeeId) return;
    this.http.delete(`https://localhost:7263/api/EmployeeMaster/${emp.employeeId}`)
      .subscribe(() => this.getAllEmployees());
  }

  // Reset form to empty
  resetForm() {
    this.employeeId = null;
    this.firstName = '';
    this.lastName = '';
    this.contactNumber = '';
    this.email = '';
    this.city = '';
    this.address = '';
    this.submitted = false; // reset submitted flag
  }
}
