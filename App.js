/**
 * App.js
 *
 * Application entry point.
 * Responsibility: render the root navigator.
 *
 * All navigation configuration (screens, headers, routes)
 * lives in src/navigation/AppNavigator.jsx
 */

import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return <AppNavigator />;
}
