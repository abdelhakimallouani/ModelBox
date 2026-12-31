
import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Provider } from '../../models/provider.interface';

@Injectable({
    providedIn: 'root'
})
export class ProviderService {

    private http = inject(HttpClient);

    private apiUrl = 'http://localhost:3001/providers';

    getProviders(): Observable<Provider[]> {
        return this.http.get<Provider[]>(this.apiUrl);
    }
}
