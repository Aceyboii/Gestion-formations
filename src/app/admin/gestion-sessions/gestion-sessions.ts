import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { session, Formation, Formateur } from '../../../interfaces';

@Component({
  selector: 'app-gerer-sessions',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './gestion-sessions.html',
  styleUrls: ['./gestion-sessions.css']
})
export class GestionSessions implements OnInit {

  sessions: session[] = [];
  formations: Formation[] = [];
  formateurs: Formateur[] = [];

  idformation = 0;
  formateur = '';
  datedebut = '';
  dateFin = '';
  nbCandidats = 0;

  editingSessionId: number | null = null;
  editIdFormation = 0;
  editFormateur = '';
  editDateDebut = '';
  editDateFin = '';
  editNbCandidats = 0;

  ngOnInit(): void {
    this.loadFormations();
    this.loadFormateurs();
    this.loadSessions();
  }

  loadFormations() {
    this.formations = JSON.parse(localStorage.getItem('formations') || '[]');
  }

  loadFormateurs() {
    this.formateurs = JSON.parse(localStorage.getItem('formateurs') || '[]');
  }

  loadSessions() {
    this.sessions = JSON.parse(localStorage.getItem('sessions') || '[]');
  }

  saveSessions() {
    localStorage.setItem('sessions', JSON.stringify(this.sessions));
  }

  ajouterSession() {
    if (!this.idformation || !this.formateur || !this.datedebut || !this.dateFin) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }


    const s: session = {
      id: Date.now(),
      idformation: this.idformation,
      formateur: this.formateur, 
      datedebut: this.datedebut,
      dateFin: this.dateFin,
      nbCandidats: this.nbCandidats
    };

    this.sessions.push(s);
    this.saveSessions();
    this.resetForm();
  }

  resetForm() {
    this.idformation = 0;
    this.formateur = '';
    this.datedebut = '';
    this.dateFin = '';
    this.nbCandidats = 0;
  }

  supprimerSession(id: number) {
    if (!confirm('Supprimer cette session ?')) return;
    this.sessions = this.sessions.filter(s => s.id !== id);
    this.saveSessions();
  }

  startEditSession(s: session) {
    this.editingSessionId = s.id;
    this.editIdFormation = s.idformation;
    this.editFormateur = s.formateur;
    this.editDateDebut = s.datedebut;
    this.editDateFin = s.dateFin;
    this.editNbCandidats = s.nbCandidats;
  }

  cancelEditSession() {
    this.editingSessionId = null;
  }

  saveEditSession(id: number) {
    const s = this.sessions.find(x => x.id === id);
    if (!s) return;

    s.idformation = this.editIdFormation;
    s.formateur = this.editFormateur;
    s.datedebut = this.editDateDebut;
    s.dateFin = this.editDateFin;
    s.nbCandidats = this.editNbCandidats;

    this.saveSessions();
    this.editingSessionId = null;
  }

  getFormationTitle(id: number): string {
    const f = this.formations.find(x => x.id === id);
    return f ? f.title : '—';
  }
}
