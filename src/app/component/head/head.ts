import { Component } from '@angular/core';
import {NgOptimizedImage} from "@angular/common";
import { LoggedIn } from "../logged-in/logged-in";


@Component({
  selector: 'app-head',
  imports: [NgOptimizedImage, LoggedIn],
  templateUrl: './head.html',
  styleUrl: './head.css',
})
export class Head {

}
