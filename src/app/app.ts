import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html'
})
export class App implements OnInit {
  employees: any[] = [];
  newEmployee = { name: '', department: '' };
  apiUrl = 'http://localhost:8080/api/employees';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.http.get<any[]>(this.apiUrl).subscribe(data => {
      this.employees = data;
    });
  }

  addEmployee(): void {
    if (!this.newEmployee.name || !this.newEmployee.department) {
      alert('Please fill all fields!');
      return;
    }
    this.http.post(this.apiUrl, this.newEmployee).subscribe(() => {
      this.newEmployee = { name: '', department: '' };
      this.loadEmployees();
    });
  }

  deleteEmployee(id: number): void {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
      this.loadEmployees();
    });
  }
}