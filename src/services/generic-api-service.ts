import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import { Environment } from '../model/environment';

export abstract class GenericApiService {

  protected baseUrl:string;
   constructor(
     @Inject('env') protected environment: Environment,
     protected http: HttpClient,
     entityName: string
   ) {
     this.baseUrl = `${this.environment.apiUrl}/${entityName}`;
  }

  read(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  list(): Observable<any> {
    return this.http.get(`${this.baseUrl}`);
  }
  create(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}`, data);
  }

  update(id: string, data: any): Observable<any> {
    return this.http.patch(`${this.baseUrl}/${id}`, data);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

}
