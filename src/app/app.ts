import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WeatherService } from '../services/weather';
import { Weather } from '../model/weather';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DatePipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

  weatherService = inject(WeatherService)
  weatherList!: Weather[];

  ngOnInit(): void {
    this.weatherService.list().subscribe({
      next: (res: Weather[]) => this.weatherList = res
    })
  }


}
