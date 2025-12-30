import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Formateur } from '../../../interfaces';

@Component({
  selector: 'app-gestions-formateurs',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './gestions-formateurs.html',
  styleUrls: ['./gestions-formateurs.css']
})
export class GestionFormateurs implements OnInit {

  formateurs: Formateur[] = [];
  nom = '';
  prenom = '';
  photo = '';
  email = '';
  tel = '';
  cin = '';
  cv = '';
  specialite = '';

  editingFormateurId: number | null = null;
  editNom = '';
  editPrenom = '';
  editPhoto = '';
  editEmail = '';
  editTel = '';
  editCin = '';
  editCv = '';
  editSpecialite = '';

  ngOnInit(): void {
    this.loadFormateurs();
  }

  loadFormateurs() {
    this.formateurs = JSON.parse(localStorage.getItem('formateurs') || '[]');
  }

  saveFormateurs() {
    localStorage.setItem('formateurs',JSON.stringify(this.formateurs));
  }
  ajouterFormateur() {
    if (!this.nom || !this.prenom || !this.email || !this.tel || !this.cin || !this.cv) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    const f: Formateur = {
      id: Date.now(),
      nom: this.nom,
      prenom: this.prenom,
      photo: this.photo,
      email: this.email,
      tel: this.tel,
      cin: this.cin,
      cv: this.cv,
      specialite: this.specialite.split(',').map(s => s.trim()).filter(s => s)
    };

    this.formateurs.push(f);
    this.saveFormateurs();

    this.resetForm();
  }
  resetForm() {
     this.nom = '';
    this.prenom = '';
    this.photo = '';
    this.email = '';
    this.tel = '';
    this.cin = '';
    this.cv = '';
    this.specialite = '';
  }

  supprimerFormateur(id: number) {
    if (!confirm('Supprimer ce formateur ?')) return;

    this.formateurs = this.formateurs.filter(f => f.id !== id);
    this.saveFormateurs();
  }
  startEditFormateur(f: Formateur) {
    this.editingFormateurId = f.id;

    this.editNom = f.nom;
    this.editPrenom = f.prenom;
    this.editPhoto = f.photo;
    this.editEmail = f.email;
    this.editTel = f.tel;
    this.editCin = f.cin;
    this.editCv = f.cv;
    this.editSpecialite = f.specialite.join(', ');
  }

  saveEditFormateur(id: number) {
    const f = this.formateurs.find(x => x.id === id);
    if (!f) return;

    f.nom = this.editNom;
    f.prenom = this.editPrenom;
    f.photo = this.editPhoto;
    f.email = this.editEmail;
    f.tel = this.editTel;
    f.cin = this.editCin;
    f.cv = this.editCv;
    f.specialite = this.editSpecialite.split(',').map(s => s.trim()).filter(s => s);
    this.saveFormateurs();
    this.cancelEditFormateur();
  }

  cancelEditFormateur() {
    this.editingFormateurId = null;
    this.editNom = '';
    this.editPrenom = '';
    this.editPhoto = '';
    this.editEmail = '';
    this.editTel = '';
    this.editCin = '';
    this.editCv = '';
    this.editSpecialite = '';
  }
}
