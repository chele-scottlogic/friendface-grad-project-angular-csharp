import { Routes } from '@angular/router';
import { Posts } from './components/posts/posts';
import { Authors } from './components/authors/authors';
import { Welcome } from './components/welcome/welcome';
import { AuthorProfile } from './components/author-profile/author-profile';

export const routes: Routes = [
    {
        path: '',
        component: Welcome,
    },
    {
        path: 'posts',
        component: Posts,
    },
    {
        path: 'authors',
        component: Authors,
    },
    {
        path: 'authors/:id',
        component: AuthorProfile,
    }
];
