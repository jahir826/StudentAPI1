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
    address2: "",
    department: "Operations",
    employeeType: "Full Time"
  }

  studentList: any[] = [];
  displayStudents: any[] = [];
  searchTerm: string = '';
  searchField: string = 'name';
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
      address2: 'Near Park',
      department: 'Operations',
      employeeType: 'Full Time',
      status: 'Active'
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
      address2: 'Block A',
      department: 'Sales',
      employeeType: 'Manager',
      status: 'Pending'
    }
  ];

  http = inject(HttpClient);

  ngOnInit(): void {
    this.getAllStudent();
  }

  get formCompletionPercent(): number {
    const fields = ['studName', 'email', 'mobileNo', 'city', 'state', 'addressLine1'];
    const filled = fields.filter((field) => (this.studentobj?.[field] || '').toString().trim().length > 0).length;
    return Math.round((filled / fields.length) * 100);
  }

  get completionLabel(): string {
    if (this.formCompletionPercent >= 80) return 'Ready to submit';
    if (this.formCompletionPercent >= 50) return 'Good progress';
    return 'Draft in progress';
  }

  getDepartment(student: any): string {
    return student?.department || 'Operations';
  }

  getStatus(student: any): string {
    return student?.status || 'Active';
  }

  getAllStudent() {
    this.http.get("https://localhost:7058/api/StudentMaster")
      .subscribe({
        next: (result: any) => {
          this.apiReady = true;
          this.studentList = (Array.isArray(result) ? result : []).map((student: any) => ({
            ...student,
            department: student?.department || 'Operations',
            status: student?.status || 'Active'
          }));
          this.onSearchInput();
        },
        error: (error) => {
          console.log("API Error => ", error);
          this.apiReady = false;
          this.studentList = this.fallbackStudents.map((student: any) => ({
            ...student,
            department: student?.department || 'Operations',
            status: student?.status || 'Active'
          }));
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
      const department = student?.department?.toString().toLowerCase() || '';
      const city = student?.city?.toString().toLowerCase() || '';
      const email = student?.email?.toString().toLowerCase() || '';

      if (this.searchField === 'department') return department.includes(term);
      if (this.searchField === 'city') return city.includes(term);
      if (this.searchField === 'email') return email.includes(term);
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

    const optimisticRecord = this.prepareRecordForLocalDisplay(payload);
    this.applyLocalSave(optimisticRecord);
    this.resetForm();
    this.showForm = false;

    const request = this.isEditMode
      ? this.http.put(`https://localhost:7058/api/StudentMaster/${payload.studentId}`, payload)
      : this.http.post("https://localhost:7058/api/StudentMaster", payload);

    request.subscribe({
      next: (response: any) => {
        const savedRecord = this.normalizeRecord(response && typeof response === 'object' ? response : payload, optimisticRecord.studentId);
        this.replaceLocalRecord(savedRecord);
        this.onSearchInput();
        const message = this.isEditMode ? "Student Updated Successfully" : "Student Saved Successfully";
        alert(message);
      },
      error: (err) => {
        console.log("Save Error => ", err);
        this.onSearchInput();
        alert(this.isEditMode ? 'Student Updated Locally' : 'Student Saved Locally');
      }
    });
  }

  private isValidStudent(payload: any): boolean {
    const name = (payload?.studName || '').toString().trim();
    const email = (payload?.email || '').toString().trim();
    return name.length > 0 && email.length > 0;
  }

  private prepareRecordForLocalDisplay(payload: any): any {
    const nextId = this.studentList.length > 0
      ? Math.max(...this.studentList.map((student) => Number(student.studentId))) + 1
      : 1;

    return {
      ...payload,
      studentId: this.isEditMode ? payload.studentId || nextId : nextId,
      department: payload.department || 'Operations',
      employeeType: payload.employeeType || 'Full Time',
      status: payload.status || 'Active'
    };
  }

  private applyLocalSave(record: any) {
    if (this.isEditMode) {
      this.studentList = this.studentList.map((student) =>
        student.studentId === record.studentId ? { ...student, ...record } : student
      );
    } else {
      this.studentList = [...this.studentList, record];
    }

    this.apiReady = false;
    this.onSearchInput();
  }

  private replaceLocalRecord(record: any) {
    if (!record?.studentId) {
      return;
    }

    this.studentList = this.studentList.map((student) =>
      student.studentId === record.studentId ? { ...student, ...record } : student
    );

    this.onSearchInput();
  }

  private normalizeRecord(record: any, fallbackId: number): any {
    return {
      ...record,
      studentId: record?.studentId ?? fallbackId,
      department: record?.department || 'Operations',
      employeeType: record?.employeeType || 'Full Time',
      status: record?.status || 'Active'
    };
  }

  openForm() {
    this.resetForm();
    this.showForm = true;
  }

  editStudent(student: any) {
    this.studentobj = {
      ...student,
      department: student?.department || 'Operations',
      employeeType: student?.employeeType || 'Full Time'
    };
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
      address2: "",
      department: "Operations",
      employeeType: "Full Time"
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