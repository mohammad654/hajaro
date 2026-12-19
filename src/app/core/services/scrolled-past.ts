import { DOCUMENT, DestroyRef, Signal, afterNextRender, inject, signal } from '@angular/core';

/** True while the page is scrolled further than `distance` pixels. Always false on the server. */
export function scrolledPast(distance: number): Signal<boolean> {
  const scrolled = signal(false);
  const window = inject(DOCUMENT).defaultView;
  const destroyRef = inject(DestroyRef);

  afterNextRender(() => {
    if (!window) return;
    const update = () => scrolled.set(window.scrollY > distance);
    // The page may already be scrolled (back button, reload). Wait a frame: reading the position
    // during start-up would force an extra layout.
    const firstRead = window.requestAnimationFrame(update);
    window.addEventListener('scroll', update, { passive: true });
    destroyRef.onDestroy(() => {
      window.cancelAnimationFrame(firstRead);
      window.removeEventListener('scroll', update);
    });
  });
  return scrolled.asReadonly();
}
