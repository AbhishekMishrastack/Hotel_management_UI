import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { DashboardComponent } from './Components/dashboard/dashboard.component';
import { PostRoomComponent } from './Components/post-room/post-room.component';
import { UpdateRoomComponent } from './Components/update-room/update-room.component';

const routes: Routes = [
  { path: '', component: AdminComponent },
  {path:'dashboard', component: DashboardComponent },
  {path :'post-room', component: PostRoomComponent},
  {path :'room/:id/edit', component: UpdateRoomComponent}

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
