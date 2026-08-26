/**
 * routes.js
 *
 * Central source of truth for all navigation route names.
 * Using constants instead of magic strings prevents typos
 * that would cause silent navigation failures.
 *
 * Usage:
 *   import { ROUTES } from '../constants/routes';
 *   navigation.navigate(ROUTES.HOME);
 */

export const ROUTES = {
  WELCOME: 'Welcome',
  HOME: 'CodeDocs',
  FRONTEND: 'Frontend',
  BACKEND: 'Backend',
  DATABASE: 'DataBase',
  SYSTEM_LEVEL: 'SystemLevel',
  EXPLORE: 'ExploreDocs',
};

