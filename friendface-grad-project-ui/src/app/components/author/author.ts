import { Component, input } from '@angular/core';
import { UserModel } from '../../types/user-model';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-author',
  styleUrl: './author.css',
  templateUrl: './author.html',
})
export class Author {
  author = input<UserModel>();
}
