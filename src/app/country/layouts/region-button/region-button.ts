import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { Region, REGIONS } from '../../interfaces/region';

@Component({
  selector: 'app-region-button',
  imports: [],
  templateUrl: './region-button.html',
  styleUrl: './region-button.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegionButton {
  regions = REGIONS;
  value = output<string>();
}
