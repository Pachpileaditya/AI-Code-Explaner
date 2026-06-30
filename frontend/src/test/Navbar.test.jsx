import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import Navbar from '../components/Navbar';
import { ThemeProvider } from '../context/ThemeContext';

describe('Navbar', () => {
  const renderNavbar = () =>
    render(
      <MemoryRouter>
        <ThemeProvider>
          <Navbar onToggleSidebar={() => {}} />
        </ThemeProvider>
      </MemoryRouter>
    );

  it('renders the brand name', () => {
    renderNavbar();
    expect(screen.getByText('AI Code Explainer')).toBeInTheDocument();
  });

  it('renders navigation links', () => {
    renderNavbar();
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('History')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
  });

  it('renders the theme toggle button', () => {
    renderNavbar();
    expect(screen.getByLabelText('Toggle theme')).toBeInTheDocument();
  });
});
