import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AcpVanillaDateRangePicker } from '@acontplus/ng-components';

interface Range {
  from: string;
  to: string;
}

@Component({
  selector: 'app-date-range-page',
  imports: [AcpVanillaDateRangePicker],
  templateUrl: './date-range.html',
  styleUrl: './date-range.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateRangePage {
  readonly basic = signal<Range | null>(null);
  readonly withTime = signal<Range | null>(null);
  readonly filter = signal<Range | null>(null);
  readonly filterEnabled = signal(true);
  readonly bottom = signal<Range | null>(null);
}
