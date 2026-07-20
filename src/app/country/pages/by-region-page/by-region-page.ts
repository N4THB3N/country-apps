import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RegionButton } from "../../layouts/region-button/region-button";
import { CountryList } from "../../components/country-list/country-list";
import { CountryService } from '../../services/country';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';

@Component({
  selector: 'app-by-region-page',
  imports: [RegionButton, CountryList],
  templateUrl: './by-region-page.html',
  styleUrl: './by-region-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ByRegionPage {
  countryService = inject(CountryService);
  query = signal('');

  countryResource = rxResource({
    params: () => ({query: this.query()}),
    stream: ({params}) => {
      if(!params.query ) return of([]);

      return this.countryService.searchByRegion(params.query)
    }
  });
}
