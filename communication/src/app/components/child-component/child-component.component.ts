import { Component, EventEmitter, Output } from '@angular/core';
import { ChildInfo } from '../../interfaces/child-info';

@Component({
  selector: 'app-child-component',
  imports: [],
  templateUrl: './child-component.component.html'
})
export class ChildComponentComponent  {
  
  @Output()
  childInfo : EventEmitter<ChildInfo> = new EventEmitter<ChildInfo>();

  sendChildInfo() {
    this.childInfo.emit({
      name : 'Tejas Joshi',
      age : 24
    });
  }

}



