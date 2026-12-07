import { Component, input } from '@angular/core';
import { UserModel } from '../../types/user-model';

@Component({
  imports: [],
  selector: 'app-author',
  styleUrl: './author.css',
  templateUrl: './author.html',
})
export class Author {
  author = input<UserModel>();
}
