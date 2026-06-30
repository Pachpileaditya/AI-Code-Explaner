import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import HistoryCard from '../components/HistoryCard';
import { ThemeProvider } from '../context/ThemeContext';

const mockItem = {
  id: '1',
  language: 'Python',
  code: 'def hello():\n    print("Hello, World!")',
  codePreview: 'def hello():\n    print("Hello, World!',
  createdAt: new Date().toISOString(),
  summary: 'A simple function that prints a greeting.',
};

describe('HistoryCard', () => {
  const renderCard = () =>
    render(
      <ThemeProvider>
        <HistoryCard
          item={mockItem}
          index={0}
          onClick={() => {}}
          onDelete={() => {}}
        />
      </ThemeProvider>
    );

  it('renders the language badge', () => {
    renderCard();
    expect(screen.getByText('Python')).toBeInTheDocument();
  });

  it('renders a code preview', () => {
    renderCard();
    expect(screen.getByText(/def hello/)).toBeInTheDocument();
  });

  it('renders the summary preview', () => {
    renderCard();
    expect(screen.getByText(/simple function/i)).toBeInTheDocument();
  });
});
