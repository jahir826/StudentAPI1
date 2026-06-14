import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Student } from '../student';

describe('Student', () => {
  let component: Student;
  let fixture: ComponentFixture<Student>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Student, HttpClientTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(Student);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not save an empty student record', () => {
    component.studentobj = { studentId: 0, studName: '', email: '', city: '' };
    component.saveStudent();

    expect(component.studentList.length).toBe(0);
    expect(component.showForm).toBeFalse();
  });

  it('should filter students and open the edit form with existing values', () => {
    component.studentList = [
      { studentId: 1, studName: 'John Doe', email: 'john@test.com', city: 'Delhi' },
      { studentId: 2, studName: 'Jane Doe', email: 'jane@test.com', city: 'Mumbai' },
    ];

    component.searchTerm = 'john';
    component.onSearchInput();

    expect(component.displayStudents.length).toBe(1);
    expect(component.displayStudents[0].studName).toBe('John Doe');

    component.editStudent(component.studentList[0]);

    expect(component.isEditMode).toBeTrue();
    expect(component.showForm).toBeTrue();
    expect(component.studentobj.studName).toBe('John Doe');
  });
});
