import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  constructor(private http:HttpClient){}
  getProduct(){
    return this.http.get("https://dummyjson.com/products")
  }
  
  getSingleProducts(id:string){
    return this.http.get(`https://dummyjson.com/products/${id}`);
  }
}
