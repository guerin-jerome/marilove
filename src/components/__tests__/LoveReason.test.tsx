import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoveReason from '../LoveReason';
import { loveReasons } from '../../content/messages';

describe('raisons amoureuses', () => {
  const setup = () => ({ ...render(<LoveReason />), user: userEvent.setup() });

  it('invite à découvrir une raison puis affiche des raisons sans répétition immédiate', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    const { user } = setup();
    expect(screen.getByRole('status')).toHaveTextContent('mille petits détails');
    await user.click(screen.getByRole('button', { name: /Dis-moi pourquoi/i }));
    expect(screen.getByRole('status')).toHaveTextContent(loveReasons[0]);
    await user.click(screen.getByRole('button', { name: /Encore une raison/i }));
    expect(screen.getByRole('status')).toHaveTextContent(loveReasons[1]);
  });

  it('permet de découvrir une raison au clavier', async () => {
    const { user } = setup();
    await user.tab();
    expect(screen.getByRole('button')).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: /Encore une raison/i })).toHaveFocus();
  });
});
