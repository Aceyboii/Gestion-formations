import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Formation } from '../../../interfaces';

@Component({
  selector: 'app-gerer-formations',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './gestion-formations.html',
  styleUrls: ['./gestion-formations.css']
})
export class GestionFormations implements OnInit {

  formations: Formation[] = [];

  editingFormationId: number | null = null;
  title = '';
  description = '';
  duration = 0;
  level: 'débutant' | 'intermédiaire' | 'avancé' = 'débutant';
  tags = '';
  image = '';
  programmePdf = '';

  ngOnInit(): void {
    this.loadFormations();
  }

  loadFormations() {
    this.formations = JSON.parse(localStorage.getItem('formations') || '[]');
  }

  saveFormations() {
    localStorage.setItem('formations', JSON.stringify(this.formations));
  }

  ajouterFormation() {
    const f: Formation = {
      id: Date.now(),
      title: this.title,
      description: this.description,
      duration: this.duration,
      level: this.level,
      tags: this.tags.split(',').map(t => t.trim()).filter(Boolean),
      image: this.image,
      programmePdf: this.programmePdf
    };

    this.formations.push(f);
    this.saveFormations();
    this.resetForm();
  }

  startEditFormation(f: Formation) {
    this.editingFormationId = f.id;
    this.title = f.title;
    this.description = f.description;
    this.duration = f.duration;
    this.level = f.level;
    this.tags = f.tags.join(', ');
    this.image = f.image;
    this.programmePdf = f.programmePdf;
  }

  saveEditFormation(id: number) {
    const f = this.formations.find(x => x.id === id);
    if (!f) return;

    f.title = this.title;
    f.description = this.description;
    f.duration = this.duration;
    f.level = this.level;
    f.tags = this.tags.split(',').map(t => t.trim()).filter(Boolean);
    f.image = this.image;
    f.programmePdf = this.programmePdf;

    this.saveFormations();
    this.resetForm();
  }

  cancelEditFormation() {
    this.resetForm();
  }

  supprimerFormation(id: number) {
    if (!confirm('Supprimer cette formation ?')) return;
    this.formations = this.formations.filter(f => f.id !== id);
    this.saveFormations();
  }

  resetForm() {
    this.editingFormationId = null;
    this.title = '';
    this.description = '';
    this.duration = 0;
    this.level = 'débutant';
    this.tags = '';
    this.image = '';
    this.programmePdf = '';
  }
}
