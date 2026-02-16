import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Backend } from '../../services/backend';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  swap:boolean = false;
  name:string = '';
  pass:string = '';
  errorMessage = '';
  loading:boolean = false;
  sender = inject(Backend);

  swapswap(){
    this.swap = !this.swap;
  }

  submitForm(){
    if(this.name.trim().length <= 0 && this.pass.trim().length <= 0){
      console.error(`Form submitted with missing information: ${this.name}, ${this.pass}`);
      this.errorMessage = "Please fill in both username and password.";
    } else {
      this.errorMessage = '';
      this.loading = true;
      this.sender.LogIn(this.name, this.pass).then((res) => {
        if(res === 1){
          console.log('Login successful');
          this.errorMessage = '';
        } else if(res === -1){
          console.warn('Login failed: Invalid credentials');
          this.errorMessage = 'Invalid username or password. Please try again.';
        } else {
          console.error('Login failed: An error occurred during login');
          this.errorMessage = 'An error occurred during login. Please try again later.';
        }
      })
      .catch((error) => {
        console.error('Error during login:', error);
        this.errorMessage = 'An error occurred during login. Please try again later.';
      })
      .finally(() => {
        this.loading = false;
      });
    }
  }
}
