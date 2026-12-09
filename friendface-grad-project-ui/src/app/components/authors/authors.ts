import { Component } from '@angular/core';
import { Author } from '../author/author';
import { UserModel } from '../../types/user-model';

@Component({
  imports: [Author],
  selector: 'app-authors',
  styleUrl: './authors.css',
  templateUrl: './authors.html',
})
export class Authors {
    authors: UserModel[] = [
      {
        id: 'd718b002-d127-47bf-bb46-58145062e6e9', // Kevin
        name: "Kevin",
        avatar: "#FFA600",
      },
      {
        id: 'facb78cf-39b1-450e-98d9-348fc70e0365', // Bob
        name: "Bob",
        avatar: "#ffd900",
      },
      {
        id: 'f7a7d43a-ff5a-43a7-b18f-1f648fc9aa09', // Stuart
        name: "Stuart",
        avatar: "#0077ff",
      },
    ]
}
