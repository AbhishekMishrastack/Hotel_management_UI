import { Component } from '@angular/core';
import { Form, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { AdminService } from '../../Admin-services/admin.service';

@Component({
  selector: 'app-post-room',
  templateUrl: './post-room.component.html',
  styleUrl: './post-room.component.css'
})
export class PostRoomComponent {

  roomDetailsForm:FormGroup;


  constructor(private router:Router,private fb:FormBuilder,private message:NzMessageService,
    private adminService:AdminService
  ){
    console.log("Post room component loaded");  


    this.roomDetailsForm=this.fb.group({
      name:['',Validators.required],
    type:['',Validators.required],
    price:['',Validators.required],

    });

  }
  onSubmit(){
  console.log("Room details form submitted",this.roomDetailsForm.value);
  this.adminService.postRoomDetails(this.roomDetailsForm.value).subscribe((res:any)=>{
    console.log("Response"+res);
   if(res.status === 200){
    this.message.success('Room posted successfully');
    this.roomDetailsForm.reset();
    this.router.navigateByUrl('/admin/dashboard');
   }
},(err:any)=>{
  this.message.error('Room posting failed');
  console.error('Room posting failed', err);  
}
  )
  }
}
