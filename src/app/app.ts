import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { EmployeeModel } from './Model/Employee';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
// employeeForm?: FormGroup=new FormGroup({});
// employeeObj:EmployeeModel=new EmployeeModel();

// constructor(){
//   this.createForm()

  
// }
// createForm(){
//   this.employeeForm=new FormGroup({
//     empid:new FormControl(this.employeeObj.empId),
//     name: new FormControl(this.employeeObj.name),
//     city: new FormControl(this.employeeObj.city),
//     address:new FormControl(this.employeeObj.address),
//     contactNo: new FormControl(this.employeeObj.contactNo),
//     email: new FormControl(this.employeeObj.email),
//     state:new FormControl(this.employeeObj.email),
//     pinCode:new FormControl(this.employeeObj.pinCode) 
//   })
// }
}
