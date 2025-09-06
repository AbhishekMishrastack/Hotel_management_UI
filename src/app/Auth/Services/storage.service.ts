import { Injectable } from '@angular/core';

const TOKEN='TOKEN';
const user='user';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  constructor() { }

  static saveToken(token:string):void{
    window.sessionStorage.removeItem(TOKEN);
    window.sessionStorage.setItem(TOKEN,token); 
  }

  static saveUser(userData:any):void{
    window.sessionStorage.removeItem(user);
    window.sessionStorage.setItem(user,JSON.stringify(userData));
  }

  static getToken():string | null{
    return window.sessionStorage.getItem(TOKEN);
  }
  static getUser():any{
    const userData=window.sessionStorage.getItem(user);
    if(userData){
      return JSON.parse(userData);
    }
    return null;
  }
  static getUserid():number | null{
    const userData=window.sessionStorage.getItem(user);
    if(userData){
      const userObj=JSON.parse(userData);
      return userObj.id;
    }
    return null;
  }
  static getUserRole():string | null{
    const userData=window.sessionStorage.getItem(user);
    if(userData){
      const userObj=JSON.parse(userData);
      return userObj.role;
    }
    return null;
  }
  static isAdminLoggedIn():boolean{
   if(this.getToken() === null){
    return false;
   }
   const role=this.getUserRole();
   return role === 'ADMIN';
  }
  static isUserLoggedIn():boolean{
   if(this.getToken() === null){
    return false;
   }
   const role=this.getUserRole();
   return role === 'CUSTOMER';
  }
  static signOut():void{
    window.sessionStorage.removeItem(TOKEN);
    window.sessionStorage.removeItem(user);
  }

}
