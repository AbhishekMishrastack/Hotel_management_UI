import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { NgZorroAntdModule } from "../../../NgZorroAntdModule";
import { NzRowDirective } from "ng-zorro-antd/grid";
import { AuthService } from '../../Services/Auth/auth.service';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm!:FormGroup;

  constructor(private fb:FormBuilder,private authService:AuthService,private router:Router,private message:NzMessageService) { 
  this.registerForm=this.fb.group({
    email:[null,[Validators.required,Validators.email]],
    password:[null,[Validators.required,Validators.minLength(6)]],
    name:[null,[Validators.required,Validators.minLength(3)]],
  })
  }
 ngOninit(){
  
 }
 submitForm(){
  this.authService.registerUser(this.registerForm.value).subscribe((res:any)=>{
    console.log("Response"+res);
   if(res.status === 200){
    this.message.success('Registration successful');
    this.registerForm.reset();
    this.router.navigateByUrl('/');
   }
  },(err:any)=>{
    this.message.error('Registration failed');
    console.error('Registration failed', err);
  })
 }
}
