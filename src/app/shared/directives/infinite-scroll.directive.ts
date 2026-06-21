import {Directive, effect, ElementRef, inject, input, OnDestroy, OnInit, output, signal,} from '@angular/core';

@Directive({
  selector: '[appInfiniteScroll]',
})
export class InfiniteScrollDirective implements OnInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  public readonly disabled = input(false);
  public readonly rootMargin = input('200px');

  public readonly scrolled = output<void>();

  private intersecting = signal(false);

  private observer?: IntersectionObserver;

  public constructor() {
    effect(() => {
      if (!this.disabled() && this.intersecting()) {
        this.scrolled.emit();
      }
    });
  }

  public ngOnInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        this.intersecting.set(entries.some((entry) => entry.isIntersecting));
        if (this.intersecting() && !this.disabled()) {
          this.scrolled.emit();
        }
      },
      { rootMargin: this.rootMargin() },
    );

    this.observer.observe(this.host.nativeElement);
  }

  public ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
