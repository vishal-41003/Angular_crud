export class EmployeeModel{
    empId:number;
    name:string;
    city:string;
    state:string;
    email:string;
    contactNo:string;
    address:string;
    pinCode:string;

    constructor(){
        this.empId=1;
        this.name='';
        this.city='';
        this.contactNo='';
        this.state='';
        this.address='';
        this.email='';
        this.pinCode='';
    }
}