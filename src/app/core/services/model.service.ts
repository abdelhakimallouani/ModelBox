import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Model } from '../../models/model.interface';

@Injectable({
    providedIn: 'root'
})
export class ModelService {

    private http = inject(HttpClient);

    private apiUrl = 'http://localhost:3001/models';

    getModels(): Observable<Model[]> {
        return this.http.get<Model[]>(this.apiUrl);
    }

    getModelById(id: string): Observable<Model> {
        return this.http.get<Model>(`${this.apiUrl}/${id}`);
    }
}
