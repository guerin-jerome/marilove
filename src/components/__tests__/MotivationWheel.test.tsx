import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import MotivationWheel from '../MotivationWheel';
import { themes, wheelMessages } from '../../content/messages';
import { SPIN_DURATION } from '../../lib/wheel';
import { installMatchMedia } from '../../test/matchMedia';

describe('roue de la motivation', () => {
  const setup = (reduced = false) => {
    const motion = installMatchMedia(reduced);
    // Let Testing Library's asynchronous interaction wrapper drain its zero-delay timer.
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTimeAsync });
    return { ...render(<MotivationWheel />), user, motion };
  };

  it.each([
    { random: 0, theme: themes[0] },
    { random: 0.4, theme: themes[1] },
    { random: 0.9, theme: themes[2] },
  ])('annonce $theme.label seulement après la rotation et permet de rejouer', async ({ random, theme }) => {
    vi.spyOn(Math, 'random').mockReturnValueOnce(random).mockReturnValue(0);
    const { user } = setup();
    const button = screen.getByRole('button', { name: /Faire tourner/i });
    await user.click(button);
    expect(button).toBeDisabled();
    expect(screen.getByRole('status')).not.toHaveTextContent(wheelMessages[theme.id][0]);
    await user.click(button);
    act(() => vi.advanceTimersByTime(SPIN_DURATION + 150));
    expect(button).toBeEnabled();
    expect(screen.getByRole('status')).toHaveTextContent(theme.label);
    expect(screen.getByRole('status')).toHaveTextContent(wheelMessages[theme.id][0]);
    await user.click(button);
    expect(button).toBeDisabled();
    act(() => vi.advanceTimersByTime(SPIN_DURATION + 150));
    expect(button).toBeEnabled();
  });

  it('affiche le résultat immédiatement en mouvement réduit et évite la répétition du message', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    const { user } = setup(true);
    const button = screen.getByRole('button', { name: /Faire tourner/i });
    await user.click(button);
    expect(button).toBeEnabled();
    expect(screen.getByRole('status')).toHaveTextContent(wheelMessages.love[0]);
    await user.click(button);
    expect(screen.getByRole('status')).toHaveTextContent(wheelMessages.love[1]);
  });

  it('termine immédiatement si la réduction des animations est activée pendant le tour', async () => {
    const { user, motion } = setup();
    const button = screen.getByRole('button');
    await user.click(button);
    act(() => motion.change(true));
    expect(button).toBeEnabled();
    expect(screen.getByRole('status')).not.toHaveTextContent('surprise se prépare');
  });

  it('nettoie le minuteur lors du démontage', async () => {
    const { user, unmount } = setup();
    await user.click(screen.getByRole('button'));
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
