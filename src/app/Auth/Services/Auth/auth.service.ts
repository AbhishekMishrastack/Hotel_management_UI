import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { StorageService } from '../storage.service';

const basicURL='http://localhost:8080/';
@Injectable({
  providedIn: 'root'
})
export class AuthService {

    isAdminLoggedIn=StorageService.isAdminLoggedIn();
    isUserLoggedIn=StorageService.isUserLoggedIn();
  constructor(private http:HttpClient) { }

  registerUser(signupData:any):Observable<any>{
    return this.http.post(basicURL+'api/auth/signup',signupData);
  }
  loginUser(loginData:any):Observable<any>{
    return this.http.post(basicURL+'api/auth/login',loginData);
  }
}
