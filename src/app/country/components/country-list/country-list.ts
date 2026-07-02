import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Country } from '../../interfaces/rest-countries';

@Component({
  selector: 'app-country-list',
  imports: [],
  templateUrl: './country-list.html',
  styleUrl: './country-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountryList {
  countries = input.required<Country[]>();
}
