import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { describe, it, expect, afterEach } from 'vitest';
import { Sidebar } from './sidebar';

@Component({ standalone: true, template: '' })
class Page {}

describe('skip link on the active route', () => {
  afterEach(() => document.getElementById('main-content')?.remove());
  for (const path of ['/dashboard', '/drivers', '/statistics']) {
    it(`keeps ${path} while focusing the main content`, async () => {
      TestBed.configureTestingModule({
        imports: [Sidebar],
        providers: [
          provideRouter([
            { path: 'dashboard', component: Page },
            { path: 'drivers', component: Page },
            { path: 'statistics', component: Page },
          ]),
        ],
      });
      const router = TestBed.inject(Router);
      await router.navigateByUrl(path);
      const fixture = TestBed.createComponent(Sidebar);
      fixture.detectChanges();
      await fixture.whenStable();
      const main = document.createElement('main');
      main.id = 'main-content';
      main.tabIndex = -1;
      document.body.appendChild(main);
      const event = new Event('click', { cancelable: true });
      fixture.componentInstance.skipToContent(event);
      expect(event.defaultPrevented).toBe(true);
      expect(document.activeElement).toBe(main);
      expect(router.url).toBe(path);
      expect(fixture.componentInstance.skipHref).toBe(path + '#main-content');
    });
  }
});

describe('Sidebar', () => {
  it('preserves navigation labels when collapsing so mobile layout can display them', async () => {
    TestBed.configureTestingModule({ imports: [Sidebar], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Sidebar);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLButtonElement>('button')?.click();
    await fixture.whenStable();

    expect(element.querySelector('aside')?.getAttribute('data-collapsed')).toBe('true');
    expect(
      [...element.querySelectorAll('nav a span')].map((label) => label.textContent?.trim()),
    ).toEqual(['Painel', 'Equipes', 'Pilotos', 'Corridas', 'Estatísticas']);
    expect(element.querySelector('button')?.getAttribute('aria-expanded')).toBe('false');
  });
});
