import {Component, signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {InfiniteScrollDirective} from '../src/app/shared/directives/infinite-scroll.directive';

class MockIntersectionObserver {
  static last: MockIntersectionObserver | null = null;

  readonly disconnect = vi.fn();

  constructor(private readonly callback: IntersectionObserverCallback) {
    MockIntersectionObserver.last = this;
  }

  emit(isIntersecting: boolean): void {
    this.callback(
      [{ isIntersecting } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    );
  }
}

@Component({
  imports: [InfiniteScrollDirective],
  template: `<div appInfiniteScroll [disabled]="disabled()" (scrolled)="onScrolled()"></div>`,
})
class HostComponent {
  readonly disabled = signal(false);
  scrolledCount = 0;
  onScrolled(): void {
    this.scrolledCount++;
  }
}

describe('InfiniteScrollDirective', () => {
  beforeEach(() => {
    MockIntersectionObserver.last = null;
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    TestBed.configureTestingModule({ imports: [HostComponent] });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('emits scrolled when the sentinel intersects', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    MockIntersectionObserver.last!.emit(true);
    expect(fixture.componentInstance.scrolledCount).toBe(1);
  });

  it('does not emit when the sentinel is not intersecting', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    MockIntersectionObserver.last!.emit(false);
    expect(fixture.componentInstance.scrolledCount).toBe(0);
  });

  it('does not emit while disabled', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();
    MockIntersectionObserver.last!.emit(true);
    expect(fixture.componentInstance.scrolledCount).toBe(0);
  });

  it('re-emits when re-enabled while the sentinel is still intersecting', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();
    MockIntersectionObserver.last!.emit(true); // still intersecting, but disabled
    expect(fixture.componentInstance.scrolledCount).toBe(0);

    fixture.componentInstance.disabled.set(false);
    fixture.detectChanges();
    await fixture.whenStable(); // let the re-check effect flush
    expect(fixture.componentInstance.scrolledCount).toBe(1);
  });

  it('disconnects the observer when destroyed', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const observer = MockIntersectionObserver.last!;
    fixture.destroy();
    expect(observer.disconnect).toHaveBeenCalled();
  });
});
