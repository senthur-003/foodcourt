import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private httpClient: HttpClient) { }

  get(url: any, p0: unknown):Observable<any> {
    return this.httpClient.get(url)
  }
  post(url: any, data: any):Observable<any> {
    return this.httpClient.post(url, data);
  }
  patch(url: any, data: any):Observable<any> {
    return this.httpClient.patch(url, data);
  }
  delete(url: any, id: any):Observable<any> {
    return this.httpClient.delete(url, id);
  }
}