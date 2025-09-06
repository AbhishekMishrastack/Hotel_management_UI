import { HttpClient, HttpHandler, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { StorageService } from '../../../Auth/Services/storage.service';
  const BASE_URL='http://localhost:8081/';


@Injectable({
  providedIn: 'root'
})

export class AdminService {


  constructor(private http:HttpClient) {

   }
   postRoomDetails(roomData:any){
    return this.http.post(BASE_URL+'api/admin/room',roomData,{
      headers:this.createCustomHeaders(),
    });
   }
    getRoomById(id:any){
    return this.http.get(BASE_URL+`api/admin/roomById/${id}`,{
      headers:this.createCustomHeaders(),
    });
   }
    deleteById(id:any){
    return this.http.delete(BASE_URL+`api/admin/deleteRoomById/${id}`,{
      headers:this.createCustomHeaders(),
    });
   }
    updateRoom(roomData:any,id:number){
    return this.http.put(BASE_URL+`api/admin/roomUpDate/${id}`,roomData,{
      headers:this.createCustomHeaders(),
    });
   }
   createCustomHeaders(){
    
    let headers:HttpHeaders=new HttpHeaders();
    return headers.set(
      'Authorization',
      'Bearer '+ StorageService.getToken()
    )
   }

   getRoomsOnPage(pageNumber:number){
    return this.http.get(BASE_URL+`api/admin/room/${pageNumber}`,{
      headers:this.createCustomHeaders(),
    });
   }
}
