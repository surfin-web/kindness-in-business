import { render, screen } from '@testing-library/react';
import { Button } from '../button';
import { expect, test } from 'vitest';

test('renders button with text', () => {
  render(<Button>Click me</Button>);
  expect(screen.getByText('Click me')).toBeInTheDocument();
});

test('applies variant classes', () => {
  render(<Button variant="destructive">Delete</Button>);
  const button = screen.getByText('Delete');
  expect(button).toHaveClass('bg-destructive');
});
