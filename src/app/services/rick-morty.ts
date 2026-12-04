import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, Character } from '../models/character.model';

@Injectable({
  providedIn: 'root',
})
export class RickMortyService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'https://rickandmortyapi.com/api/character';

  getCharacters(page: number = 1, name: string = ''): Observable<ApiResponse> {
    let params = new HttpParams().set('page', page.toString());
    if (name.trim()) {
      params = params.set('name', name.trim());
    }
    return this.http.get<ApiResponse>(this.baseUrl, { params });
  }

  getCharacterById(id: string): Observable<Character> {
    return this.http.get<Character>(`${this.baseUrl}/${id}`);
  }
}
