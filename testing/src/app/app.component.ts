import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  myForm : FormGroup;

  constructor(private readonly fb : FormBuilder) {
    this.myForm = this.fb.group({
      name : ['', Validators.required],
      skills : this.fb.array([])
    });
  }

  // Getter for easy access
  get skills() : FormArray {
    return this.myForm.get('skills') as FormArray;
  }

  // Add new skill
  addSkill(skill : string) {
    this.skills.push(this.fb.control(skill, Validators.required));
    console.log(this.skills);
  }

  // Remove skill
  removeSkill(index : number) {
    this.skills.removeAt(index);
  }

  // Submit form
  onSubmit() : void {
    console.log(this.myForm.value);
  }
}
