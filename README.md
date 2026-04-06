📚 1. Documentation API complète (pour README.md)
markdown
# ITTIQ CRM - API Documentation

## Base URL
http://localhost:5000/api

text

## Authentication
Toutes les routes protégées nécessitent un token JWT dans le header :
Authorization: Bearer <votre_token>

text

---

## 🔐 Auth

### Register - Créer un compte
POST /auth/register

text
**Body :**
```json
{
  "name": "Admin Test",
  "email": "admin@test.com",
  "password": "123456"
}
Réponse : 201 Created

json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOi...",
    "user": {
      "id": "...",
      "name": "Admin Test",
      "email": "admin@test.com",
      "role": "standard_user"
    }
  }
}
Login - Connexion
text
POST /auth/login
Body :

json
{
  "email": "admin@test.com",
  "password": "123456"
}
Réponse : 200 OK

json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOi...",
    "user": {
      "id": "...",
      "name": "Admin Test",
      "email": "admin@test.com",
      "role": "standard_user"
    }
  }
}
Get Profile - Récupérer mon profil
text
GET /auth/profile
Headers: Authorization: Bearer <token>
Réponse : 200 OK

🏢 Organizations
Create Organization - Créer une organisation
text
POST /organizations
Headers: Authorization: Bearer <token>
Body :

json
{
  "name": "Ma Société",
  "sector": "Tech",
  "country": "France"
}
Réponse : 201 Created

Get Organization - Récupérer mon organisation
text
GET /organizations
Headers: Authorization: Bearer <token>
Réponse : 200 OK

Update Organization - Mettre à jour
text
PUT /organizations
Headers: Authorization: Bearer <token>
Body :

json
{
  "name": "Nouveau Nom",
  "sector": "IT"
}
Update Pipeline Stages - Configurer les étapes
text
PUT /organizations/pipeline
Headers: Authorization: Bearer <token>
Body :

json
{
  "stages": [
    { "id": "s1", "name": "Nouveau", "color": "#6366f1" },
    { "id": "s2", "name": "Contacté", "color": "#f59e0b" }
  ]
}
👥 Users (Admin only)
Get All Users - Lister les utilisateurs
text
GET /users
Headers: Authorization: Bearer <token>
Réponse : 200 OK

📇 Contacts
Get All Contacts - Lister les contacts
text
GET /contacts?status=active
Headers: Authorization: Bearer <token>
Query params: status = active, archived, all

Get Contact By ID
text
GET /contacts/:id
Create Contact
text
POST /contacts
Body :

json
{
  "firstName": "Jean",
  "lastName": "Dupont",
  "email": "jean@test.com",
  "phone": "0612345678"
}
Update Contact
text
PUT /contacts/:id
Archive Contact
text
DELETE /contacts/:id
Restore Contact
text
POST /contacts/:id/restore
🎯 Leads
Get All Leads
text
GET /leads?status=active
Create Lead
text
POST /leads
Body :

json
{
  "title": "Vente CRM",
  "contactId": "ID_DU_CONTACT",
  "expectedValue": 50000,
  "dueDate": "2025-12-31"
}
Update Lead Stage (Drag & Drop)
text
PUT /leads/:id/stage
Body :

json
{
  "stage": "s2"
}
Archive / Restore Lead
text
DELETE /leads/:id
POST /leads/:id/restore
📊 Pipeline
Get Pipeline Stages
text
GET /pipeline
Update Pipeline Stages (Admin only)
text
PUT /pipeline
📝 Activities
Get Activities by Contact
text
GET /activities/contact/:contactId
Get Activities by Lead
text
GET /activities/lead/:leadId
Create Activity
text
POST /activities
Body :

json
{
  "type": "note",
  "body": "Client intéressé",
  "contactId": "ID_DU_CONTACT"
}
Types disponibles: note, call, meeting, email

⏰ Reminders
Get All Reminders
text
GET /reminders?status=open&overdue=true
Create Reminder
text
POST /reminders
Body :

json
{
  "title": "Appeler client",
  "assigneeId": "ID_USER",
  "dueDate": "2025-12-31",
  "relatedTo": "contact",
  "relatedId": "ID_CONTACT"
}
Complete Reminder
text
PUT /reminders/:id/complete
📊 Dashboard
Get Dashboard Statistics
text
GET /dashboard
Réponse :

json
{
  "leadsByStage": [...],
  "overdueReminders": [...],
  "recentActivities": [...],
  "totalContacts": 42,
  "totalLeads": 15,
  "totalValue": 125000
}
Codes HTTP
Code	Signification
200	Succès
201	Créé
204	Supprimé (pas de contenu)
400	Erreur de validation
401	Non authentifié
403	Accès refusé (rôle insuffisant)
404	Ressource non trouvée
500	Erreur serveur

##npm install -D jest @types/jest ts-jest supertest @types/supertest