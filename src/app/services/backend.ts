import { inject, Injectable } from '@angular/core';
import { Login } from './login';
import axios from 'axios';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Backend {
  loginService = inject(Login);

  async LogIn(username:string, password:string){
    console.log(`Logging in with username: ${username} and password: ${password}`);
    try {
      const back = await axios.post(`${environment.API_LOC}/v1/login`,{ username, password });
      if(back.status === 200){
        this.loginService.token = back.data.token;
        this.loginService.user = back.data.user;
        return 1;
      }else{
        return -1;
      }
    } catch (error) {
      console.error('Error during login:', error);
      return -2;
    }
  }
}
