import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ExplanationCard from '../components/ExplanationCard';
import { ThemeProvider } from '../context/ThemeContext';

const mockData = {
  summary: 'This code defines a simple greeting function.',
  functions: [{ name: 'hello', purpose: 'Prints a greeting message' }],
  logic: 'Step 1: Define the function\nStep 2: Print the message',
  complexity: { time: 'O(1)', space: 'O(1)' },
  optimizedCode: 'def hello(): print("Hello")',
  warnings: ['Function has no return value'],
};

describe('ExplanationCard', () => {
  const renderCard = () =>
    render(
      <ThemeProvider>
        <ExplanationCard data={mockData} />
      </ThemeProvider>
    );

  it('renders the summary section', () => {
    renderCard();
    expect(screen.getByText('Summary')).toBeInTheDocument();
    expect(screen.getByText(/simple greeting function/i)).toBeInTheDocument();
  });

  it('renders functions table', () => {
    renderCard();
    expect(screen.getByText('Functions')).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'hello' })).toBeInTheDocument();
    expect(screen.getByText(/Prints a greeting message/i)).toBeInTheDocument();
  });

  it('renders complexity section', () => {
    renderCard();
    expect(screen.getByText('Complexity')).toBeInTheDocument();
    expect(screen.getAllByText('O(1)').length).toBeGreaterThanOrEqual(2);
  });

  it('renders warnings section', () => {
    renderCard();
    expect(screen.getByText('Warnings')).toBeInTheDocument();
    expect(screen.getByText(/Function has no return value/i)).toBeInTheDocument();
  });
});
