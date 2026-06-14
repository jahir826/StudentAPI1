import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Student implements OnInit {

  studentobj: any = {
    studentId: 0,
    studName: "",
    mobileNo: "",
    email: "",
    city: "",
    state: "",
    pincode: "",
    addressLine1: "",
    address2: ""
  }

  studentList: any[] = [];
  displayStudents: any[] = [];
  searchTerm: string = '';
  showForm: boolean = false;
  isEditMode: boolean = false;
  searchSuggestionVisible: boolean = false;
  apiReady: boolean = true;

  private readonly fallbackStudents: any[] = [
    {
      studentId: 1,
      studName: 'John Doe',
      mobileNo: '9876543210',
      email: 'john@example.com',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110001',
      addressLine1: 'Main Road',
      address2: 'Near Park'
    },
    {
      studentId: 2,
      studName: 'Jane Smith',
      mobileNo: '9123456780',
      email: 'jane@example.com',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      addressLine1: 'Lake View',
      address2: 'Block A'
    }
  ];

  http = inject(HttpClient);

  ngOnInit(): void {
    this.getAllStudent();
  }

  getAllStudent() {
    this.http.get("https://localhost:7058/api/StudentMaster")
      .subscribe({
        next: (result: any) => {
          this.apiReady = true;
          this.studentList = Array.isArray(result) ? result : [];
          this.onSearchInput();
        },
        error: (error) => {
          console.log("API Error => ", error);
          this.apiReady = false;
          this.studentList = [...this.fallbackStudents];
          this.onSearchInput();
        }
      });
  }

  onSearchInput() {
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) {
      this.displayStudents = [...this.studentList];
      return;
    }

    this.displayStudents = this.studentList.filter((student: any) => {
      const name = student?.studName?.toString().toLowerCase() || '';
      return name.includes(term);
    });
  }

  selectSuggestion(student: any) {
    this.searchTerm = student.studName;
    this.displayStudents = [student];
    this.searchSuggestionVisible = false;
  }

  hideSuggestions() {
    setTimeout(() => {
      this.searchSuggestionVisible = false;
    }, 150);
  }

  saveStudent() {
    const payload = { ...this.studentobj };

    if (!this.isValidStudent(payload)) {
      alert('Please enter at least the student name and email.');
      return;
    }

    const request = this.isEditMode
      ? this.http.put(`https://localhost:7058/api/StudentMaster/${payload.studentId}`, payload)
      : this.http.post("https://localhost:7058/api/StudentMaster", payload);

    request.subscribe({
      next: () => {
        const message = this.isEditMode ? "Student Updated Successfully" : "Student Saved Successfully";
        alert(message);
        this.getAllStudent();
        this.resetForm();
        this.showForm = false;
      },
      error: (err) => {
        console.log("Save Error => ", err);
        this.handleLocalSave(payload);
      }
    });
  }

  private isValidStudent(payload: any): boolean {
    const name = (payload?.studName || '').toString().trim();
    const email = (payload?.email || '').toString().trim();
    return name.length > 0 && email.length > 0;
  }

  private handleLocalSave(payload: any) {
    if (this.isEditMode) {
      this.studentList = this.studentList.map((student) =>
        student.studentId === payload.studentId ? { ...student, ...payload } : student
      );
    } else {
      const nextId = this.studentList.length > 0
        ? Math.max(...this.studentList.map((student) => Number(student.studentId))) + 1
        : 1;
      this.studentList = [...this.studentList, { ...payload, studentId: nextId }];
    }

    this.apiReady = false;
    this.onSearchInput();
    this.resetForm();
    this.showForm = false;
    alert(this.isEditMode ? 'Student Updated Locally' : 'Student Saved Locally');
  }

  openForm() {
    this.resetForm();
    this.showForm = true;
  }

  editStudent(student: any) {
    this.studentobj = { ...student };
    this.isEditMode = true;
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.isEditMode = false;
    this.resetForm();
  }

  resetForm() {
    this.studentobj = {
      studentId: 0,
      studName: "",
      mobileNo: "",
      email: "",
      city: "",
      state: "",
      pincode: "",
      addressLine1: "",
      address2: ""
    };
    this.isEditMode = false;
  }

  deleteStudent(id: number) {
    console.log("Delete Id => ", id);

    if (!confirm("Are you sure you want to delete this student?")) {
      return;
    }

    this.http.delete(
      `https://localhost:7058/api/StudentMaster/${id}`
    ).subscribe({
      next: () => {
        alert("Student Deleted Successfully");
        this.getAllStudent();
      },
      error: (err) => {
        console.log("Delete Error => ", err);
        this.studentList = this.studentList.filter((student) => student.studentId !== id);
        this.onSearchInput();
        alert("Student Deleted Locally");
      }
    });
  }

}