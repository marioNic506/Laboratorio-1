// src\routes.ts

import { Router } from 'express';

import { TodoRoutes } from './features/todos';
import { AuthDatasourceImpl, AuthMiddleware, AuthRepositoryImpl, AuthRoutes } from './features/auth';

export class AppRoutes {
	static get routes(): Router {
		const router = Router();

		// Composition root: auth is created once here and injected into the features that need it
		const authMiddleware = new AuthMiddleware(new AuthRepositoryImpl(new AuthDatasourceImpl()));

		router.use('/auth', AuthRoutes.routes);
		router.use('/todos', TodoRoutes.routes(authMiddleware.validateJWT));

		// rest of routes
		// ...

		return router;
	}
}
