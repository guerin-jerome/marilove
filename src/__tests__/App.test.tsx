import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';
import { loveReasons, smileReasons, themes, wheelMessages } from '../content/messages';

describe('page des petites attentions', () => {
  const setup = () => render(<App />);

  it('présente les trois parties et les mêmes dix raisons à chaque visite', () => {
    const { unmount } = setup();
    const reasons = screen.getByRole('list');
    expect(within(reasons).getAllByRole('listitem')).toHaveLength(10);
    smileReasons.forEach(reason => expect(within(reasons).getByText(reason)).toBeInTheDocument());
    expect(screen.getAllByRole('region')).toHaveLength(3);
    unmount();
    setup();
    smileReasons.forEach(reason => expect(screen.getByRole('list')).toHaveTextContent(reason));
  });

  it('fournit les quantités de contenus prévues sans doublons', () => {
    expect(smileReasons).toHaveLength(10);
    expect(loveReasons.length).toBeGreaterThanOrEqual(40);
    expect(new Set(loveReasons).size).toBe(loveReasons.length);
    themes.forEach(theme => {
      expect(wheelMessages[theme.id].length).toBeGreaterThanOrEqual(15);
      expect(new Set(wheelMessages[theme.id]).size).toBe(wheelMessages[theme.id].length);
    });
  });
});
