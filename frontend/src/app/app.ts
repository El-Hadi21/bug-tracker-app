import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // 1. On importe le module des formulaires
import { TicketService } from './services/ticket'; // Vérifie bien que ce chemin correspond à ton fichier
import { Ticket } from './models/ticket';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule], // 2. On l'ajoute ici
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  tickets: Ticket[] = [];

  // Variables pour stocker ce que l'utilisateur tape dans le formulaire
  nouveauTitre: string = '';
  nouvelleDescription: string = '';
  nouvellePriorite: string = 'Moyenne';

  constructor(private ticketService: TicketService) {}

  ngOnInit(): void {
    this.chargerTickets();
  }

  chargerTickets(): void {
    this.ticketService.getTickets().subscribe({
      next: (donnees) => { this.tickets = donnees; },
      error: (err) => { console.error('Erreur', err); }
    });
  }

  // La méthode qui sera appelée quand on cliquera sur "Créer le ticket"
  ajouterTicket(): void {
    if (!this.nouveauTitre) return; // Si le titre est vide, on ne fait rien

    const nvTicket: Ticket = {
      titre: this.nouveauTitre,
      description: this.nouvelleDescription,
      statut: 'Ouvert',
      priorite: this.nouvellePriorite
    };

    this.ticketService.createTicket(nvTicket).subscribe({
      next: (ticketCree) => {
        // On ajoute le nouveau ticket tout en haut de notre liste affichée
        this.tickets.unshift(ticketCree);

        // On vide les champs du formulaire
        this.nouveauTitre = '';
        this.nouvelleDescription = '';
        this.nouvellePriorite = 'Moyenne';
      },
      error: (err) => { console.error('Erreur lors de la création', err); }
    });
  }
  // La méthode pour supprimer un ticket
  supprimerTicket(id: number | undefined): void {
    if (!id) return; // Sécurité au cas où l'ID n'existe pas

    // Demande de confirmation standard
    if (confirm("Es-tu sûr de vouloir supprimer ce ticket ?")) {
      this.ticketService.deleteTicket(id).subscribe({
        next: () => {
          // Si le backend dit OK, on met à jour notre tableau local
          // On garde tous les tickets SAUF celui qui a cet ID
          this.tickets = this.tickets.filter(ticket => ticket.id !== id);
        },
        error: (err) => { console.error('Erreur lors de la suppression', err); }
      });
    }
  }
}
