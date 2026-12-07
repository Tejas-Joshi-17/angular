import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  id : number;

  constructor(private readonly route : ActivatedRoute) {
    this.id = this.route.snapshot.params['id'];
  }
}


