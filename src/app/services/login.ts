import { Injectable } from '@angular/core';
import User from '../types/User.model';
import axios from 'axios';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Login {
  user:User = new User('', '', 0, 0, '', []);
  token:string = '';
  private timeout:number = Date.now();



  async getUser(id:number = 1){
    try {
      if(id === -1) return null;

      const response = await axios.get(`${environment.API_LOC}/v1/user/${id}`);
      const data = response.data;
      this.user = new User(data.username, data.email, data.phoneNumber, data.id, data.userId, data.allowedServers);
      this.timeout = Date.now() + 1000 * 60 * 60 * 24;
      return this.user;
    } catch (error) {
      console.error('Error fetching user data:', error);
      return null;
    }
  }

  get User():User | undefined {
    if(this.timeout>Date.now()){
      return this.user;
    } else {
      return undefined;
    }
  }
}
