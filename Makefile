.PHONY: help install build up down restart logs test clean

help: ## Affiche l'aide
	@echo "Commandes disponibles:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-20s\033[0m %s\n", $$1, $$2}'

install: ## Installer les dépendances
	cd backend && npm install
	cd frontend && npm install

build: ## Construire les images Docker
	docker-compose build

up: ## Démarrer tous les services
	docker-compose up -d

down: ## Arrêter tous les services
	docker-compose down

restart: ## Redémarrer les services
	docker-compose restart

logs: ## Voir tous les logs
	docker-compose logs -f

logs-backend: ## Logs backend uniquement
	docker-compose logs -f backend

logs-frontend: ## Logs frontend uniquement
	docker-compose logs -f frontend

shell-backend: ## Shell dans backend
	docker-compose exec backend sh

shell-frontend: ## Shell dans frontend
	docker-compose exec frontend sh

shell-db: ## Shell PostgreSQL
	docker-compose exec postgres psql -U pmuser -d project_management

prisma-generate: ## Générer le client Prisma
	cd backend && npx prisma generate

prisma-migrate: ## Créer une migration
	cd backend && npx prisma migrate dev --name $(name)

prisma-studio: ## Ouvrir Prisma Studio
	cd backend && npx prisma studio

prisma-seed: ## Peupler la DB
	cd backend && npx prisma db seed

test-backend: ## Tests backend
	docker-compose exec backend npm run test

test-frontend: ## Tests frontend
	docker-compose exec frontend npm run test

clean: ## Nettoyer tout
	docker-compose down -v
	rm -rf backend/node_modules frontend/node_modules
	rm -rf backend/dist frontend/.next

dev: ## Lancer en mode dev
	docker-compose up --build

prod-build: ## Build production
	docker-compose -f docker-compose.prod.yml build

prod-up: ## Lancer en production
	docker-compose -f docker-compose.prod.yml up -d