import { Routes } from '@angular/router';
import { Posts } from './components/posts/posts';
import { Authors } from './components/authors/authors';
import { Welcome } from './components/welcome/welcome';
import { Author } from './components/author/author';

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
        component: Author,
    }
];
