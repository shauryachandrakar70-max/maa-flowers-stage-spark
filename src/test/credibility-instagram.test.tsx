import { render, screen } from '@testing-library/react';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { InstagramFollow } from '@/components/InstagramFollow';
import { Journey } from '@/components/Journey';
import { site } from '@/config/site';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { strings } from '@/i18n/content';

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

describe('business credibility and Instagram', () => {
  it('displays only the verified establishment year and delivered-project figure', () => {
    render(
      <LanguageProvider>
        <Journey />
      </LanguageProvider>,
    );

    const figures = screen
      .getAllByText(/^(?:\d{4}|\d[\d,]*\+)$/)
      .map((element) => element.textContent);
    expect(figures).toEqual(['2021', '500+']);
  });

  it('opens the official Instagram profile externally without embedding Instagram', () => {
    const { container } = render(
      <LanguageProvider>
        <InstagramFollow />
      </LanguageProvider>,
    );

    const link = screen.getByRole('link', { name: strings.en.instagram.follow });
    expect(link).toHaveAttribute(
      'href',
      'https://www.instagram.com/maa_flowers_stage_sfx_firework/',
    );
    expect(link).toHaveAttribute('href', site.instagram.url);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
    expect(link).toHaveAttribute('rel', expect.stringContaining('noreferrer'));
    expect(container.querySelector('iframe')).not.toBeInTheDocument();
  });
});
