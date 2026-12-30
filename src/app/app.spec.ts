import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { SITE } from './content/site';

describe('Home', () => {
  it('shows contact details and links to the menu form', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create('/');
    const page = harness.routeNativeElement!;

    expect(page.querySelector('#contact')?.textContent).toContain(SITE.phone);
    expect(page.querySelector('a.button')?.getAttribute('href')).toBe('/menu');
  });
});
