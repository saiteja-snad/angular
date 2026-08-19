import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, Validators,ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('reac');

  productForm = new FormGroup({
    Title: new FormControl(' ',[Validators.required,]),
    price: new FormControl('0',[Validators.required,]),
    Description: new FormControl(' ',[Validators.required,]),
    Image: new FormControl(' ')
});
}
