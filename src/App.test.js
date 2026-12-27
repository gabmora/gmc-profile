import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('leads with her name and switches to French', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Gabriela Morales');
  fireEvent.click(screen.getByRole('button', { name: 'Passer en français' }));
  expect(screen.getByRole('heading', { name: 'Projets' })).toBeInTheDocument();
});

test('screenshot gallery opens and closes', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /view screenshots/i }));
  expect(screen.getByRole('dialog')).toHaveTextContent('Demo data');
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
