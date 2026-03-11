import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { WeatherService } from '../services/weather';
import { of } from 'rxjs';

describe('App', () => {
  const weatherServiceMock = {
    list: vi.fn()
  };

  beforeEach(async () => {

    weatherServiceMock.list.mockReturnValue(
      of([
        { id: 1, date: '2026-03-11', temperatureC: 12, summary: 'Cool' },
        { id: 2, date: '2026-03-11', temperatureC: 12, summary: 'Cool' }
      ])
    );

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        { provide: WeatherService, useValue: weatherServiceMock }
      ]
    }).compileComponents();

  });
  it('should load weather list on init', () => {

    const fixture = TestBed.createComponent(App);
    const component = fixture.componentInstance;

    fixture.detectChanges(); // déclenche ngOnInit

    expect(weatherServiceMock.list).toHaveBeenCalled();
    expect(component.weatherList.length).toBe(2);

  });

  it('should render weather rows', () => {
    const fixture = TestBed.createComponent(App);
    const component = fixture.componentInstance;

    fixture.detectChanges(); // déclenche ngOnInit

    expect(weatherServiceMock.list).toHaveBeenCalled();

  const rows = fixture.nativeElement.querySelectorAll('tbody tr');

  expect(rows.length).toBe(2);
  });
});
