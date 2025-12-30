import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { session, Formation } from '../../../interfaces';
import { Navbar } from "../../navbar/navbar";

@Component({
  selector: 'app-form-condidat',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, Navbar],
  templateUrl: './form-condidat.html',
  styleUrls: ['./form-condidat.css']
})
export class FormCondidat implements OnInit {

  session!: session;
  formation!: Formation;

  nom = '';
  prenom = '';
  email = '';
  tel = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const sessionId = Number(this.route.snapshot.paramMap.get('sessionId'));
    this.loadSession(sessionId);
  }

  loadSession(id: number) {
    const sessions: session[] =
      JSON.parse(localStorage.getItem('sessions') || '[]');

    const s = sessions.find(x => x.id === id);
    if (!s) return;

    this.session = s;
    this.loadFormation(s.idformation);
  }

  loadFormation(id: number) {
    const formations: Formation[] =
      JSON.parse(localStorage.getItem('formations') || '[]');

    this.formation = formations.find(f => f.id === id)!;
  }

  inscrire() {
    if (!this.nom || !this.prenom || !this.email || !this.tel) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    this.session.nbCandidats++;

    const sessions = JSON.parse(localStorage.getItem('sessions') || '[]');
    const index = sessions.findIndex((s: session) => s.id === this.session.id);

    if (index !== -1) {
      sessions[index].nbCandidats = this.session.nbCandidats;
      localStorage.setItem('sessions', JSON.stringify(sessions));
    }

    alert('Inscription réussie');
    this.nom = '';
    this.prenom = '';
    this.email = '';
    this.tel = '';
  }
}
