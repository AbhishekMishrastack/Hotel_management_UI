import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { AdminService } from '../../Admin-services/admin.service';

@Component({
  selector: 'app-update-room',
  templateUrl: './update-room.component.html',
  styleUrl: './update-room.component.css'
})
export class UpdateRoomComponent {
  UpdateroomDetailsForm:FormGroup;
  id:any;

  constructor(private router:Router,private fb:FormBuilder,private message:NzMessageService,private activatedRoute:ActivatedRoute,
    private adminService:AdminService
  ){
    console.log("Post room component loaded");  
    this.id = this.activatedRoute.snapshot.params['id'];

    this.UpdateroomDetailsForm=this.fb.group({
      name:['',Validators.required],
    type:['',Validators.required],
    price:['',Validators.required],

    });
    this.getRoomDetailsById(this.id);
  }
  onSubmit(){ 
    console.log("Room details form submitted",this.UpdateroomDetailsForm.value);
  this.adminService.updateRoom(this.UpdateroomDetailsForm.value,this.id).subscribe((res:any)=>{
    console.log("Response"+res);
   if(res.status === 200){
    this.message.success('Room Updated successfully');
    this.UpdateroomDetailsForm.reset();
    this.router.navigateByUrl('/admin/dashboard');
   }
},(err:any)=>{
  this.message.error('Room posting failed');
  console.error('Room posting failed', err);  
}
  )
  }
  getRoomDetailsById(id:any){
    this.adminService.getRoomById(this.id).subscribe((res:any)=>{
      console.log("Response"+res);
     if(res.status === 200){
      this.UpdateroomDetailsForm.patchValue({
        name:res.Data.name,
        type:res.Data.type,
        price:res.Data.price,
      });
      this.message.success('Room details fetched successfully');
     }
  },(err:any)=>{
    this.message.error('Fetching room details failed');
    console.error('Fetching room details failed', err);
  })
  }
  deleteRoomById(id:any){
    this.adminService.deleteById(this.id).subscribe((res:any)=>{
      console.log("Response"+res);
     if(res.status === 200){
      this.message.success('Room deleted successfully');
      this.router.navigateByUrl('/admin/dashboard');
     }
  },(err:any)=>{
    this.message.error('Deleting room failed');
    console.error('Deleting room failed', err);
  })
  }
}
