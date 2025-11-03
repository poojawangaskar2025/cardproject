import { Component, OnInit } from '@angular/core';
import { imginfo } from '../../const/imginfo';
import { Icards } from '../../models/pro.interface';

@Component({
  selector: 'app-img',
  templateUrl: './img.component.html',
  styleUrls: ['./img.component.scss']
})
export class ImgComponent implements OnInit {
   imgArr:Array<Icards>= imginfo
  

  constructor() { }

  ngOnInit(): void {
  }

}
