import { Routes } from '@angular/router';
import { LoginComponent } from './component/login/login.component';
import { AboutComponent } from './component/about/about.component';
import { ContactComponent } from './component/contact/contact.component';
import { PageNotFoundComponent } from './component/page-not-found/page-not-found.component';

export const routes: Routes = [
    {path: "", redirectTo: "login", pathMatch: "full"},
    {path : "login", component : LoginComponent, title: 'login'},
    {path : "about", component : AboutComponent, title: 'about', resolve: [() => {
        setTimeout(() => {
            alert(`Getting Data from Third Party`)
        }, 2000);
        return false;
    }]},
    {path : "contact", component : ContactComponent, title: 'contact', canActivate : [() => true]},
    {path : "**", component : PageNotFoundComponent, title: 'page-not-found'}
];


