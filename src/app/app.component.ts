import { Component } from '@angular/core';
import { Ipost } from './shared/models/product.interface';
import { posts } from './shared/const/post';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'card';
  postsArr:Array<Ipost>=posts
card: any;
}
