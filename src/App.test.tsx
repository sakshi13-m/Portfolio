import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

test('links from the hero to selected work and exposes working demo destinations', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main-content');
  expect(screen.getByRole('link', { name: /see selected work/i })).toHaveAttribute('href', '#projects');
  expect(screen.getByRole('region', { name: /see what i’ve shipped/i })).toHaveAttribute('id', 'projects');
  expect(screen.getByRole('link', { name: /try bizdwaar/i })).toHaveAttribute('href', 'https://bizdwaar.in/');
  expect(screen.getByRole('link', { name: /try movieflix/i })).toHaveAttribute('href', 'https://sakshi13-m.github.io/Movie-List-App/');
});
