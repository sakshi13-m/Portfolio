import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

test('links from the hero to selected work and exposes working demo destinations', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main-content');
  expect(screen.getByRole('link', { name: /see selected work/i })).toHaveAttribute('href', '#projects');
  expect(screen.getByRole('region', { name: /selected work/i })).toHaveAttribute('id', 'projects');
  expect(screen.getByRole('link', { name: /view repository/i })).toHaveAttribute('href', 'https://github.com/sakshi13-m/BizDwaar');
  expect(screen.queryByRole('link', { name: /try bizdwaar/i })).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: /try movieflix/i })).toHaveAttribute('href', 'https://sakshi13-m.github.io/Movie-List-App/');
});

test('the Bizdwaar example separates the draft from the owner-approved listing', () => {
  render(<App />);
  const draft = screen.getByText(/AI drafts, but doesn’t guess/i).closest('details');
  const review = screen.getByText(/the owner decides what goes live/i).closest('details');
  expect(draft).not.toBeNull();
  expect(review).not.toBeNull();
  expect(draft).not.toHaveAttribute('open');
  expect(review).not.toHaveAttribute('open');
  expect(draft).toHaveTextContent('What’s the price?');
  expect(draft).not.toHaveTextContent('₹450');
  expect(review).toHaveTextContent('150 g · ₹450');
});

test('shows Expense Manager as work in progress, not a live demo', () => {
  render(<App />);
  const expense = screen.getByRole('article', { name: 'Expense Manager' });
  expect(expense).toHaveTextContent('In development');
  expect(expense.querySelector('a')).toBeNull();
  expect(screen.getByRole('link', { name: /expense manager currently building/i })).toHaveAttribute('href', '#expense-manager');
});

test('shows the NatWest promotion, published impact, and evidence for AI skills', () => {
  render(<App />);
  const natwest = screen.getByRole('article', { name: 'NatWest Group' });
  expect(natwest).toHaveTextContent('Senior Software Engineer');
  expect(natwest).toHaveTextContent('Promoted in 2025');
  expect(natwest).toHaveTextContent('30%');
  expect(natwest).toHaveTextContent('40%');
  expect(screen.getByRole('list', { name: 'NatWest technologies' })).toHaveTextContent('React Context');
  expect(screen.getByRole('list', { name: 'Applied AI skills' })).toHaveTextContent('Claude API');
  expect(screen.getByRole('link', { name: /see the bizdwaar walkthrough/i })).toHaveAttribute('href', '#bizdwaar');
});

test('gives Deqode its own experience card, award and technology tags', () => {
  render(<App />);
  const deqode = screen.getByRole('article', { name: 'Deqode' });
  expect(deqode).toHaveClass('career-card');
  expect(deqode).toHaveTextContent('Started as an intern');
  expect(deqode).toHaveTextContent('Rockstar Award');
  expect(deqode).toHaveTextContent('Fintech calculator');
  expect(screen.getByRole('list', { name: 'Deqode technologies' })).toHaveTextContent('Storybook');
});
