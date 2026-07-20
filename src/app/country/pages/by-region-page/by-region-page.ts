import { ChangeDetectionStrategy, Component, inject, linkedSignal, signal } from '@angular/core';
import { RegionButton } from "../../layouts/region-button/region-button";
import { CountryList } from "../../components/country-list/country-list";
import { CountryService } from '../../services/country';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-by-region-page',
  imports: [RegionButton, CountryList],
  templateUrl: './by-region-page.html',
  styleUrl: './by-region-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ByRegionPage {
  countryService = inject(CountryService);
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);
  queryParam = this.activatedRoute.snapshot.queryParamMap.get('query') ?? '';
  query = linkedSignal(() => this.queryParam ?? 'Americas');

  countryResource = rxResource({
    params: () => ({query: this.query()}),
    stream: ({params}) => {
      if(!params.query ) return of([]);

      this.router.navigate(['/country/by-region'], {
              queryParams: {
                query: params.query
              }
            });

      return this.countryService.searchByRegion(params.query)
    }
  });
}
