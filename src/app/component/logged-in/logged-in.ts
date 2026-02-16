import { Component, inject, OnInit } from '@angular/core';
import { Login } from '../../services/login';

@Component({
  selector: 'app-logged-in',
  imports: [],
  templateUrl: './logged-in.html',
  styleUrl: './logged-in.css',
})
export class LoggedIn implements OnInit{
  public status = inject(Login);

  ngOnInit(): void {
    this.status.getUser(this.status.User?.id || -1);
  }
}
