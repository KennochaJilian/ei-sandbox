import { TestBed } from '@angular/core/testing';
import { WeatherService } from './weather';
import { HttpClient } from '@angular/common/http';

describe('WeatherService', () => {
  let service: WeatherService;

  const httpMock = {
    get: vi.fn(),
    post: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn()
  };

  const envMock = {
    apiUrl: 'http://localhost:3000'
  };

  beforeEach(() => {

    TestBed.configureTestingModule({
      providers: [
        WeatherService,
        { provide: HttpClient, useValue: httpMock },
        { provide: 'env', useValue: envMock }
      ]
    });

    service = TestBed.inject(WeatherService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

});