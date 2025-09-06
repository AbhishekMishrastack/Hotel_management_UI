import { Component } from '@angular/core';
import { StorageService } from './Auth/Services/storage.service';
import { Router } from '@angular/router';
import {StorageService as SS} from './Auth/Services/storage.service';
import { AuthService } from './Auth/Services/Auth/auth.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'HotelManageStack';


  constructor(private router:Router,public authService:AuthService){
    console.log("App component loaded");
  }
  ngOninit(){
    // this.router.events.subscribe((val:any)=>{
    //   if(val.constructor.name === "NavigationEnd"){
    //   this.isAdminLoggedIn=StorageService.isAdminLoggedIn();
    //   this.isUserLoggedIn=StorageService.isUserLoggedIn();
    //   console.log("isAdminLoggedIn"+this.isAdminLoggedIn);
    //   console.log("isUserLoggedIn"+this.isUserLoggedIn);
    //   }
    // });
}
logout(){
  StorageService.signOut();
  this.router.navigateByUrl('/login');
}
}
