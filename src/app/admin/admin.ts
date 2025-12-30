import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Accueil } from "../public/accueil/accueil";
import { Navbar } from "../navbar/navbar";

@Component({
  selector: 'app-admin',
  imports: [RouterLink, RouterOutlet,Navbar],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {

}
