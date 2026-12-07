import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ListAccount } from '../interfaces/list-account';

@Injectable({
  providedIn: 'root'
})
export class AccountServiceService {
  
  constructor(private readonly httpClient : HttpClient) { }

  getAccountList() {
    return this.httpClient.get<ListAccount[]>('http://localhost:3000/account');
  }
  
}



