import { Injectable, inject } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { IonicBreakpoints } from 'src/theme/breakpoints';

@Injectable({ providedIn: 'root' })
export class BreakpointService {
  private observer = inject(BreakpointObserver);

  readonly isXs = toSignal(
    this.observer.observe(IonicBreakpoints.xs).pipe(map(r => r.matches)),
    { initialValue: false }
  );

  readonly isSmAndBelow = toSignal(
    this.observer.observe(IonicBreakpoints.smAndBelow).pipe(map(r => r.matches)),
    { initialValue: false }
  );

  readonly isMdAndBelow = toSignal(
    this.observer.observe(IonicBreakpoints.mdAndBelow).pipe(map(r => r.matches)),
    { initialValue: false }
  );

  readonly isLg = toSignal(
    this.observer.observe(IonicBreakpoints.lg).pipe(map(r => r.matches)),
    { initialValue: false }
  );

  readonly isXl = toSignal(
    this.observer.observe(IonicBreakpoints.xl).pipe(map(r => r.matches)),
    { initialValue: false }
  );
}