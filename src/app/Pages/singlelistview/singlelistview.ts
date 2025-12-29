import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Apiservice } from '../../apiservice';

@Component({
  selector: 'app-singlelistview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './singlelistview.html',
  styleUrl: './singlelistview.css',
})
export class Singlelistview implements OnInit {
  singleproduct: any = {};

  constructor(private route: ActivatedRoute, private apiservice: Apiservice, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    const productid = this.route.snapshot.paramMap.get('id');
    if(productid) {
      this.apiservice.getSingleProducts(productid).subscribe((data) => {
        this.singleproduct = data;
        console.log(data);
        this.cdr.detectChanges();
      });
    }
  }
}
