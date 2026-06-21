import {TestBed} from '@angular/core/testing';
import {provideRouter} from '@angular/router';
import {Header} from '../src/app/components/header/header';

describe('Header', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders the Photos and Favorites links', () => {
    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();
    const labels = Array.from(
      fixture.nativeElement.querySelectorAll('a') as NodeListOf<HTMLAnchorElement>,
    ).map((a) => a.textContent?.trim());
    expect(labels).toContain('Photos');
    expect(labels).toContain('Favorites');
  });

  it('points each link at the correct route', () => {
    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();
    const hrefs = Array.from(
      fixture.nativeElement.querySelectorAll('a') as NodeListOf<HTMLAnchorElement>,
    ).map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('/');
    expect(hrefs).toContain('/favorites');
  });
});
