import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Apiservice } from '../../apiservice';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent implements OnInit {
    product:any[]=[];
    constructor(private apiservice:Apiservice){}
    ngOnInit(){
      this.apiservice.getProduct().subscribe((data:any)=>{
      this.product=data.products;
      console.log(data)
    });
  }
}