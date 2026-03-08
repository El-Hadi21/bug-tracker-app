export interface Ticket {
  id?: number; // Le '?' signifie que l'ID est optionnel lors de la création (c'est la BDD qui le génère)
  titre: string;
  description: string;
  statut: string;
  priorite: string;
  date_creation?: string;
}
