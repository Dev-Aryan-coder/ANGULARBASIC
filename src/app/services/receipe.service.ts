import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { recipe } from '../entities/receipe';

@Injectable({
  providedIn: 'root'
})
export class ReceipeService {

  private apiUrl = 'https://dummyjson.com/recipes';

  constructor(private httpclient: HttpClient) { }

  getrecipes(): Observable<{ recipes: recipe[] }> {
    return this.httpclient.get<{ recipes: recipe[] }>(this.apiUrl);
  }

}
