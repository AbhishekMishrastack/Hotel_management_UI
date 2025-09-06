import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { AuthService } from '../../Services/Auth/auth.service';
import { StorageService } from '../../Services/storage.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginform!:FormGroup;

  constructor(
    private fb:FormBuilder,
    private authService:AuthService,
    private router:Router,
    private message:NzMessageService,
    private storageService:StorageService
  ){
  console.log("Login component loaded");
   this.loginform=this.fb.group({
      email:[null,[Validators.required,Validators.email]],
      password:[null,[Validators.required]]
    })
  }
  ngOnint(){
   
  }
  Login(data:any){
    console.log("Login form submitted",data);
  this.authService.loginUser(this.loginform.value).subscribe((res:any)=>{
    console.log("Response"+res);
   if(res.status === 200){
    if(res.data.userId != null){
      const user={
        id:res.data.userId,
        role:res.data.userRole
      }
     StorageService.saveToken(res.data.jwt);
     StorageService.saveUser(user);
     this.authService.isAdminLoggedIn=StorageService.isAdminLoggedIn();
     this.authService.isUserLoggedIn=StorageService.isUserLoggedIn();
     if(this.authService.isAdminLoggedIn){
      this.router.navigateByUrl('/admin/dashboard');
     }
     else if(this.authService.isUserLoggedIn){
      this.router.navigateByUrl('/customer/rooms');
     }
     console.log("isAdminLoggedIn"+this.authService.isAdminLoggedIn);
     console.log("isUserLoggedIn"+this.authService.isUserLoggedIn);
    }
   
    this.message.success(res.message);
    this.loginform.reset();
    // this.router.navigateByUrl('/');
   }
  },(err:any)=>{
    this.message.error('login failed');
    console.error('login failed', err);
  })
 }
}
