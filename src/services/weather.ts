import { Inject, Injectable } from '@angular/core';
import { GenericApiService } from './generic-api-service';
import { HttpClient } from '@angular/common/http';
import { Environment } from '../model/environment';

@Injectable({
  providedIn: 'root',
})
export class WeatherService extends GenericApiService {
  constructor(@Inject('env') protected override environment: Environment, http : HttpClient) {
    super(environment, http, 'weather');
  }
}
