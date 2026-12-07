import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AccountServiceService } from './services/account-service.service';
import { ListAccount } from './interfaces/list-account';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'api-call';
  accountList : ListAccount[] = [];

  constructor(private readonly accountService : AccountServiceService) {}

  ngOnInit() {
    this.accountService.getAccountList().subscribe(
      {
        next : (response : ListAccount[]) => this.accountList = response,
        error : (err : Error) => console.log(`Backend not working :- ${err.message}`),
        complete : () => console.log(`Completed`)
      }
    )
  }

}




