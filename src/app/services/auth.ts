import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class AuthService {

  private path = 'https://localhost:7000/api/auth/'
  
  constructor(private httpClient: HttpClient) {}

  public signOutExternal = () => {
    localStorage.removeItem('token')
    console.log('token deletado');
  }


  public LoginWithGoogle = (credentials: string): Observable<any> => {
    const header = new HttpHeaders().set('Content-type', 'application/json')
    return this.httpClient.post(this.path + 'LoginWithGoogle', JSON.stringify(credentials), {headers : header})
  }
}
