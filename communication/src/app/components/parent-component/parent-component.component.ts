import { Component } from '@angular/core';
import { ChildComponentComponent } from '../child-component/child-component.component';
import { ChildInfo } from '../../interfaces/child-info';

@Component({
  selector: 'app-parent-component',
  imports: [ChildComponentComponent],
  templateUrl: './parent-component.component.html'
})
export class ParentComponentComponent {

  childInformation : ChildInfo = {
    name : '',
    age : 0
  };

  receivedChildInfo(receivedChildInformation : ChildInfo) {
    this.childInformation = receivedChildInformation;
  }
  
}


