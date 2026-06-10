// import { CommonModule } from '@angular/common';
// import { HttpClient } from '@angular/common/http';
// import { Component, inject, OnInit } from '@angular/core';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app-student',
//    standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './student.html',
//   styleUrl: './student.css',
// })
// export class Student implements OnInit {

//   studentobj: any = {
//     studentId: 0,
//     studName: "",
//     mobileNo: "",
//     email: "",
//     city: "",
//     state: "",
//     pincode: "", 
//     addressLine1: "",
//     address2: ""
//   }

//   studentList: any[] = [];

//   http = inject(HttpClient);

//   ngOnInit(): void {
//     this.getAllStudent();
//   }

//   // Get All Students
//   getAllStudent() {
//     this.http.get("https://localhost:7058/api/StudentMaster")
//       .subscribe({
//         next: (result: any) => {
//           this.studentList = result;
//         },
//         error: (error) => {
//           console.log(error);
//         }
//       });
//   }

//   // Save Student
//   saveStudent() {

//     this.http.post(
//       "https://localhost:7058/api/StudentMaster",
//       this.studentobj
//     ).subscribe({

//       next: (res: any) => {

//         alert("Student Saved Successfully");

//         // Table Refresh
//         this.getAllStudent();

//         // Clear Form
//         this.studentobj = {
//           studentId: 0,
//           studName: "",
//           mobileNo: "",
//           email: "",
//           city: "",
//           state: "",
//           pincode: "", 
//           addressLine1: "",
//           address2: ""
//         };
//       },

//     error: (err) => {
//   console.log(err);
//   debugger;
// }
//     });
//   }
// }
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

  // ADDED: Form hide/show ke liye
  showForm: boolean = false;

  http = inject(HttpClient);

  ngOnInit(): void {

    console.log("ngOnInit Called");

    this.getAllStudent();
  }

  // Get All Students
  getAllStudent() {

    console.log("Calling API");

    this.http.get("https://localhost:7058/api/StudentMaster")
      .subscribe({
        next: (result: any) => {

          console.log("API Response => ", result);

          this.studentList = result;

          console.log("Total Records => ", this.studentList.length);
        },
        error: (error) => {

          console.log("API Error => ", error);

        }
      });
  }

  // Save Student
  saveStudent() {

    console.log("Save Button Clicked");

    console.log("Student Object => ", this.studentobj);

    this.http.post(
      "https://localhost:7058/api/StudentMaster",
      this.studentobj
    ).subscribe({

      next: (res: any) => {

        console.log("Save Success => ", res);

        alert("Student Saved Successfully");

        this.getAllStudent();

        // Form Reset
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

        // ADDED: Save ke baad form close
        this.showForm = false;
      },

      error: (err) => {

        console.log("Save Error => ", err);

      }
    });
  }

  // ADDED: Open Form
  openForm() {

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

    this.showForm = true;
  }

  // ADDED: Close Form
  closeForm() {
    this.showForm = false;
  }
  deleteStudent(id: number) {

  console.log("Delete Id => ", id); // Debugging

  if (!confirm("Are you sure you want to delete this student?")) {
    return;
  }

  this.http.delete(
    `https://localhost:7058/api/StudentMaster/${id}`
  ).subscribe({

    next: (res: any) => {

      console.log("Delete Success => ", res);

      alert("Student Deleted Successfully");

      this.getAllStudent(); // Refresh table
    },

    error: (err) => {

      console.log("Delete Error => ", err);

      alert("Delete Failed");
    }
  });
}

}