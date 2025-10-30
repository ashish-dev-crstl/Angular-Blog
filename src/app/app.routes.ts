import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { AboutComponent } from './pages/about.component';
import { ContactComponent } from './pages/contact.component';
import { BlogListComponent } from './pages/blog-list.component';
import { BlogDetailComponent } from './pages/blog-detail.component';

export const routes: Routes = [
    { path: '', component: HomeComponent, pathMatch: 'full' },
    { path: 'about', component: AboutComponent },
    { path: 'contact', component: ContactComponent },
    { path: 'blogs', component: BlogListComponent },
    { path: 'blog/:slug', component: BlogDetailComponent },
    { path: '**', redirectTo: '' } // Redirect unknown paths to home
];
