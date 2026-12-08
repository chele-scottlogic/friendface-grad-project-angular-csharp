import {Service} from '@angular/core';
import { UserModel } from '../types/user-model';

@Service()
export class AuthorService {
  private data: UserModel[] = [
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
      ];

  addData(item: UserModel): void {
    this.data.push(item);
  }

  getUserById(id: string | null): UserModel | undefined {
    if(id != null) return this.data.find((author) => author.id == id);

    else return undefined;
  }

  getData(): UserModel[] {
    return [...this.data];
  }
}