# 🚀 SaaS Project Management

Application SaaS multi-entreprises pour la gestion de projets et de tâches.

## Stack Technologique

- **Backend**: NestJS + TypeScript + Prisma + PostgreSQL
- **Frontend**: Next.js 14 + React + TypeScript + Tailwind CSS
- **Cache/Queue**: Redis + Bull
- **WebSocket**: Socket.io
- **Containerisation**: Docker + Docker Compose

## Prérequis

- Node.js 20+
- Docker Desktop
- Git

## Démarrage Rapide

1. **Cloner le projet**

```bash
   git clone <repo-url>
   cd project-management-saas
```

2. **Copier les variables d'environnement**

```bash
   cp .env.example .env
   # Éditez .env avec vos valeurs
```

3. **Lancer avec Docker**

```bash
   make up
   # ou
   docker-compose up -d
```

4. **Accéder aux services**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - Prisma Studio: `make prisma-studio`

## Développement

### Backend

```bash
cd backend
npm install
npx prisma migrate dev
npm run start:dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Commandes Utiles

Voir le `Makefile` pour toutes les commandes disponibles :

```bash
make help
```

## Documentation

- Guide de démarrage complet: `docs/GUIDE-DEMARRAGE.md`
- Architecture: `docs/ARCHITECTURE.md`
- API Documentation: http://localhost:3001/api (Swagger)

## License

MIT
