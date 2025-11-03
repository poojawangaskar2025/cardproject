import { Component, OnInit } from '@angular/core';
import { cards } from '../../const/pro';
import { Icards } from '../../models/pro.interface';


@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {

 cardsarr:Array<Icards>=cards
  

  constructor() { }

  ngOnInit(): void {
  }

}
