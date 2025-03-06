import { Component, inject, OnInit } from '@angular/core';
import { MasterService } from '../../services/master.service';
import { Employee, IApiResponse, IChildDept, IParentDept } from '../../model/Employee';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { error } from 'console';

@Component({
  selector: 'app-employee',
  imports: [FormsModule],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css'
})
export class EmployeeComponent implements OnInit {
parentDeptList:IParentDept[] = []
childDeptList: IChildDept [] = [];
deptId: number = 0;
employeeObj: Employee = new Employee();
employeeList: Employee[]=[];
masterService = inject(MasterService);
empService = inject(EmployeeService);
ngOnInit(): void {
    this.getParentDeptList();
    this.getEmployees;
}
getEmployees(){
  this.empService.getEmployees().subscribe((res:Employee[])=>{
    this.employeeList = res;
  })
}
getParentDeptList(){
  this.masterService.getParentDept().subscribe((res:IApiResponse)=>{
    this.getParentDeptList = res.data;
  })
}
onDebtChange(){
  this.masterService.getChildDeptByParentId(this.deptId).subscribe((res:IApiResponse)=>{
    this.childDeptList = res.data;
  })
}
onSaveEmp(){
  debugger;
  this.empService.createNewEmployee(this.employeeObj).subscribe((res:Employee)=>{
    
      alert("Employee creation success")


  },error =>{
    alert('Error from api')
  })
}


}
