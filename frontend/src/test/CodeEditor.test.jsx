import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import CodeEditor from '../components/CodeEditor';
import { ThemeProvider } from '../context/ThemeContext';

vi.mock('@monaco-editor/react', () => ({
  default: ({ value, onChange, language }) => (
    <textarea
      data-testid="monaco-editor"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={`${language} editor`}
    />
  ),
}));

describe('CodeEditor', () => {
  const renderEditor = (props = {}) =>
    render(
      <ThemeProvider>
        <CodeEditor
          value="def hello(): pass"
          onChange={() => {}}
          language="python"
          onLanguageChange={() => {}}
          {...props}
        />
      </ThemeProvider>
    );

  it('renders the editor', () => {
    renderEditor();
    expect(screen.getByTestId('monaco-editor')).toBeInTheDocument();
  });

  it('renders language selector with Python and JavaScript', () => {
    renderEditor();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Python' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'JavaScript' })).toBeInTheDocument();
  });

  it('calls onLanguageChange when language is switched', () => {
    const onLanguageChange = vi.fn();
    renderEditor({ onLanguageChange });

    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'javascript' } });

    expect(onLanguageChange).toHaveBeenCalledWith('javascript');
  });
});
