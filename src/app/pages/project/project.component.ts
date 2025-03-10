import { AsyncPipe, CommonModule, DatePipe, NgFor, NgIf } from '@angular/common';
import { Component, ElementRef, inject, OnInit, ViewChild, viewChild } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MasterService } from '../../services/master.service';
import { Observable } from 'rxjs';
import { Employee, Project, ProjectEmployee } from '../../model/Employee';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-project',
  imports: [NgIf, ReactiveFormsModule, NgFor, AsyncPipe, DatePipe,FormsModule],
  templateUrl: './project.component.html',
  styleUrl: './project.component.css'
})
export class ProjectComponent implements OnInit {
  
  @ViewChild("myModal") employeModal : ElementRef | undefined;

  currentView: string = "List";

  projectForm: FormGroup = new FormGroup({});

  projectEmployee: ProjectEmployee = new ProjectEmployee();

  employeeSrv = inject(EmployeeService);

  projectList: Project[]= [];
  
  projectEmployeeList: ProjectEmployee[]= [];

  employeeData$: Observable<Employee[]> = new Observable<Employee[]>();

  constructor(){
    this.initializeForm();
    this.employeeData$ = this.employeeSrv.getEmployees();
  }
  ngOnInit(): void {
      this.getAllProject();
  }
  OnAddEmployees(id: number){
    this.getAllProjectEmployee(id);
    this.projectEmployee.projectId = id;
    if (this.employeModal) {
      this.employeModal.nativeElement.style.display = 'block';
    }
  }
  closeModal(){
    if (this.employeModal) {
      this.employeModal.nativeElement.style.display = 'none';
    }
  }
  onEdit(prjectData: Project){
    this.initializeForm(prjectData);
  }
  initializeForm(project?: Project){
    this.projectForm = new FormGroup({
      projectId: new FormControl(project ? project.projectId:0),
      projectName:new FormControl(project ? project.projectName:""),
      clientName:new FormControl(project ? project.clientName:""),
      startDate:new FormControl(project ? project.startDate:""),
      leadByEmpId:new FormControl(project ? project.leadByEmpId:""),
      contactPerson:new FormControl(project ? project.contactPerson:""),
      contactNo:new FormControl(project ? project.contactNo:""),
      emailId: new FormControl(project ? project.emailId:"")   
    })
    this.currentView = "Create"
  }
  onAddEmp(){
    this.employeeSrv.addNewProjectEmployee(this.projectEmployee).subscribe((res:ProjectEmployee)=>{
      debugger;
      alert("Employee added to project succesfully");
      this.getAllProjectEmployee(this.projectEmployee.projectId);
    },error=>{
      alert('Error from api')
    })
  }
  onSaveProject(){
    const formValue = this.projectForm.value;
    if (formValue.projectId ==0) {
      this.employeeSrv.createNewProject(formValue).subscribe((res:Project)=>{
        debugger;
        alert("Project Created Succesfully");
        this.getAllProject();
      },error=>{
        alert('Error from api')
      })
    } else{
      this.employeeSrv.updateProject(formValue).subscribe((res:Project)=>{
        debugger;
        alert("Updated Project Succesfully")
        this.getAllProject();
      },error=>{
        alert('Error from api')
      })
    }
    debugger;

  }
  getAllProjectEmployee(id:number){
    this.employeeSrv.GetProjectEmployee().subscribe((res:ProjectEmployee[])=>{
      debugger;
      debugger;
      const record = res.filter(m=>m.projectId == id);
      this.projectEmployeeList = record;
    },error=>{
    })
  }
  getAllProject(){
    this.employeeSrv.getProjects().subscribe((res:Project[])=>{
      debugger;
      this.projectList = res;
    },error=>{
    })
  }
}
