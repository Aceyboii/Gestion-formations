import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Formation, session } from '../../../interfaces';
import { Navbar } from "../../navbar/navbar";

@Component({
  selector: 'app-detail-formations',
  standalone: true,
  imports: [CommonModule, RouterLink, Navbar],
  templateUrl: './detail-formations.html',
  styleUrls: ['./detail-formations.css']
})
export class DetailFormations implements OnInit {

  formation: Formation | null = null;
  sessions: session[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadFormation(id);
    this.loadSessions(id);
  }

  loadFormation(id: number) {
    const formations: Formation[] = JSON.parse(localStorage.getItem('formations') || '[]');

    this.formation = formations.find(f => f.id === id) || null;
  }

  loadSessions(idFormation: number) {
    const allSessions: session[] = JSON.parse(localStorage.getItem('sessions') || '[]' );

    this.sessions = allSessions.filter(s => s.idformation === idFormation);
  }
  inscrireSession() {
  const s = this.sessions[0]; 
  s.nbCandidats++;
  const allSessions = JSON.parse(localStorage.getItem('sessions') || '[]');
  const index = allSessions.findIndex((x: any) => x.id === s.id);

    if (index !== -1) {
      allSessions[index].nbCandidats = s.nbCandidats;localStorage.setItem('sessions', JSON.stringify(allSessions));
    }

  
}
isSessionFull(s: session): boolean {
  return s.nbCandidats >= 15;
}


}
