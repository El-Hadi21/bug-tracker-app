import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ticket } from '../models/ticket';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  // L'URL de ton backend Node.js
  private apiUrl = 'http://localhost:3000/tickets';

  // L'injection de dépendance (comme en Java Spring !)
  constructor(private http: HttpClient) { }

  // Méthode pour récupérer tous les tickets (READ)
  getTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(this.apiUrl);
  }

  // Méthode pour créer un ticket (CREATE)
  createTicket(ticket: Ticket): Observable<Ticket> {
    return this.http.post<Ticket>(this.apiUrl, ticket);
  }
  // Méthode pour supprimer un ticket (DELETE)
  deleteTicket(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
