import { Component } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { AdminService } from '../../Admin-services/admin.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  Rooms:any[]=[];
  currentPage=1;
  total:any;
  constructor(private adminService:AdminService,private message:NzMessageService) {
    console.log("Admin dashboard component loaded");
    this.getRooms();
  }

  getRooms(){
    this.adminService.getRoomsOnPage(this.currentPage-1).subscribe((res:any)=>{
      console.log("Response"+res);
     if(res.status === 200){
      this.Rooms=res.Data.roomDtoList;
      this.total=res.totalPages*1;
      console.log(this.Rooms);
      this.message.success('Rooms fetched successfully');
     }
  },(err:any)=>{
    this.message.error('Fetching rooms failed');
    console.error('Fetching rooms failed', err);
  })
  }
   deleteRoomById(id:any){
    this.adminService.deleteById(id).subscribe((res:any)=>{
      console.log("Response"+res);
     if(res.status === 200){
      this.message.success('Room deleted successfully');
      this.getRooms();
     }
  },(err:any)=>{
    this.message.error('Deleting room failed');
    console.error('Deleting room failed', err);
  })
  }
  pageIndexChange(vale:any){
    this.currentPage=vale;
    this.getRooms();
  }
}
