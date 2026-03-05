import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

// Initialisation de Prisma et d'Express
const prisma = new PrismaClient();
const app = express();
const port = 3000;

// Middlewares
app.use(cors()); // Autorise Angular (qui sera sur un autre port) à communiquer avec cette API
app.use(express.json()); // Permet de lire les données envoyées en format JSON dans les requêtes POST/PUT

// ==========================================
// ROUTES DE NOTRE API (CRUD pour les tickets)
// ==========================================

// 1. READ ALL : Récupérer tous les tickets
app.get('/tickets', async (req, res) => {
    try {
        const allTickets = await prisma.tickets.findMany({
            orderBy: { date_creation: 'desc' } // Trie du plus récent au plus ancien
        });
        res.json(allTickets);
    } catch (error) {
        res.status(500).json({ error: "Erreur lors de la récupération des tickets" });
    }
});

// 2. CREATE : Créer un nouveau ticket
app.post('/tickets', async (req, res) => {
    try {
        const { titre, description, statut, priorite } = req.body;
        const newTicket = await prisma.tickets.create({
            data: {
                titre,
                description,
                statut: statut || 'Ouvert',
                priorite: priorite || 'Moyenne'
            }
        });
        res.status(201).json(newTicket);
    } catch (error) {
        res.status(500).json({ error: "Erreur lors de la création du ticket" });
    }
});

// 3. UPDATE : Mettre à jour un ticket (ex: changer son statut)
app.put('/tickets/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { titre, description, statut, priorite } = req.body;

        const updatedTicket = await prisma.tickets.update({
            where: { id: Number(id) },
            data: { titre, description, statut, priorite }
        });
        res.json(updatedTicket);
    } catch (error) {
        res.status(500).json({ error: "Erreur lors de la mise à jour du ticket" });
    }
});

// 4. DELETE : Supprimer un ticket
app.delete('/tickets/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.tickets.delete({
            where: { id: Number(id) }
        });
        res.json({ message: "Ticket supprimé avec succès" });
    } catch (error) {
        res.status(500).json({ error: "Erreur lors de la suppression du ticket" });
    }
});

// ==========================================
// DÉMARRAGE DU SERVEUR
// ==========================================
app.listen(port, () => {
    console.log(`🚀 Serveur Backend démarré sur http://localhost:${port}`);
});