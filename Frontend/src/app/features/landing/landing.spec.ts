import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Landing } from './landing';

@Component({
  standalone: true,
  template: '',
})
class PanelDestination {}

describe('Landing', () => {
  it('opens the panel from the header and keeps only GitHub in the hero actions', async () => {
    await TestBed.configureTestingModule({
      imports: [Landing],
      providers: [
        provideRouter([
          { path: '', component: Landing },
          { path: 'dashboard', component: PanelDestination },
        ]),
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(Landing);
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const exploreLink = compiled.querySelector<HTMLAnchorElement>('.header-cta');
    expect(exploreLink?.getAttribute('href')).toBe('/dashboard');
    const heroLinks = compiled.querySelectorAll<HTMLAnchorElement>('.hero-actions a');
    expect(heroLinks.length).toBe(1);
    expect(heroLinks[0].href).toBe(fixture.componentInstance.repositoryUrl);
    expect(compiled.querySelectorAll('a[href^="https://github.com/"]').length).toBe(1);
    expect(heroLinks[0].textContent).toContain('Ver código no GitHub');

    exploreLink?.click();
    await fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/dashboard');
  });
});
