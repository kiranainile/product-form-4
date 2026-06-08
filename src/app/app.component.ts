import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'PRODUCT-form4';

   @ViewChild('reviewForm') reviewForm !: NgForm
  onSubmit(){
    if(this.reviewForm.invalid){
      return this.reviewForm.control.markAllAsTouched()
    }
    console.log(this.reviewForm.value);
    this.reviewForm.reset()
    

  }
}
