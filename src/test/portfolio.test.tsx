import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { Work } from '@/components/Work';
import { portfolioPhotos, videos } from '@/data/media';
import { LanguageProvider } from '@/i18n/LanguageContext';

class IntersectionObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeAll(() => {
  vi.stubGlobal('IntersectionObserver', IntersectionObserverMock);
});

afterAll(() => {
  vi.unstubAllGlobals();
});

function renderWork() {
  return render(
    <LanguageProvider>
      <Work />
    </LanguageProvider>,
  );
}

describe('premium project portfolio', () => {
  it('includes all nine unique original uploads without stock photography', () => {
    expect(portfolioPhotos).toHaveLength(9);
    expect(new Set(portfolioPhotos.map((photo) => photo.src)).size).toBe(9);
    for (const photo of portfolioPhotos) {
      expect(photo.src).toMatch(/^\/__l5e\/assets-v1\//);
      expect(photo.alt.en.length).toBeGreaterThan(0);
      expect(photo.alt.hi.length).toBeGreaterThan(0);
    }
  });

  it('classifies only visible project content and leaves the unclear entrance in All Projects', () => {
    const counts = {
      weddings: 0,
      religious: 0,
      birthdays: 0,
      corporate: 0,
      rooms: 0,
      stageSfx: 0,
    };
    for (const photo of portfolioPhotos) {
      for (const category of photo.categories) counts[category] += 1;
    }
    expect(counts).toEqual({
      weddings: 4,
      religious: 2,
      birthdays: 2,
      corporate: 0,
      rooms: 0,
      stageSfx: 1,
    });
    expect(
      portfolioPhotos.filter((photo) => photo.categories.length === 0).map((photo) => photo.id),
    ).toEqual(['celebration-entrance-balloons']);
  });

  it('shows all nine photographs and filters Birthdays to the two real birthday projects', () => {
    renderWork();
    expect(screen.getAllByRole('button', { name: /^View photograph:/ })).toHaveLength(9);

    fireEvent.click(screen.getByRole('button', { name: 'Birthdays & Parties' }));
    const birthdayPhotos = screen.getAllByRole('button', { name: /^View photograph:/ });
    expect(birthdayPhotos).toHaveLength(2);
    expect(birthdayPhotos[0]).toHaveAccessibleName(/First birthday stage/);
    expect(birthdayPhotos[1]).toHaveAccessibleName(/First birthday decoration/);
  });

  it('opens a large viewer, navigates with arrow keys, closes with Escape and restores focus', async () => {
    renderWork();
    const firstPhoto = portfolioPhotos[0];
    const secondPhoto = portfolioPhotos[1];
    expect(firstPhoto).toBeDefined();
    expect(secondPhoto).toBeDefined();
    if (!firstPhoto || !secondPhoto) return;

    const trigger = screen.getAllByRole('button', { name: /^View photograph:/ })[0];
    expect(trigger).toBeDefined();
    if (!trigger) return;
    trigger.focus();
    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog', { name: 'Project photograph viewer' });
    expect(within(dialog).getByRole('img', { name: firstPhoto.alt.en })).toBeInTheDocument();
    expect(within(dialog).getByText('01 / 09')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(within(dialog).getByRole('img', { name: secondPhoto.alt.en })).toBeInTheDocument();
    expect(within(dialog).getByText('02 / 09')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('plays the uploaded wedding video directly without a placeholder iframe', () => {
    const { container } = renderWork();
    fireEvent.click(screen.getByRole('button', { name: 'Videos' }));
    const video = container.querySelector('video');
    expect(video).toHaveAttribute('src', videos[0]?.src);
    expect(video).toHaveAttribute('controls');
    expect(container.querySelector('iframe')).not.toBeInTheDocument();
  });
});
