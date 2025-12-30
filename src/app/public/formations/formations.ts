import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Formation } from '../../../interfaces';
import { Accueil } from "../accueil/accueil";
import { Navbar } from "../../navbar/navbar";

@Component({
  selector: 'app-formations',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, Navbar],
  templateUrl: './formations.html',
  styleUrls: ['./formations.css']
})
export class Formations implements OnInit {

  formations: Formation[] = [];
  filteredFormations: Formation[] = [];
  searchTag = '';

  ngOnInit(): void {
    this.loadFormations();
    this.filteredFormations = this.formations;
  }

  loadFormations() {
    this.formations = JSON.parse(localStorage.getItem('formations') || '[]');
  }

  filterByTag() {
    const tag = this.searchTag.trim().toLowerCase();

    if (!tag) {
      this.filteredFormations = this.formations;
      return;
    }

    this.filteredFormations = this.formations.filter(f =>
      f.tags.some(t => t.toLowerCase().includes(tag))
    );
  }
}
