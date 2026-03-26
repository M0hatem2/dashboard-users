import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../assets/environment/environment';

@Injectable({
    providedIn: 'root',
})
export class ApiService {
    private readonly http = inject(HttpClient);
    private readonly baseUrl = environment.apiUrl.replace(/\/$/, '');

    get<T>(path: string, params?: HttpParams): Observable<T> {
        return this.http.get<T>(`${this.baseUrl}/${path}`, { params });
    }

    post<TRequest, TResponse>(path: string, body: TRequest): Observable<TResponse> {
        return this.http.post<TResponse>(`${this.baseUrl}/${path}`, body);
    }
}
