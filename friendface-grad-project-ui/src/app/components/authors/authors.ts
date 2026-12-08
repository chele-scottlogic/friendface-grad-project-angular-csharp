import { Component, inject } from '@angular/core';
import { Author } from '../author/author';
import { UserModel } from '../../types/user-model';
import { AuthorService } from '../../services/author.service';

@Component({
  imports: [Author],
  selector: 'app-authors',
  styleUrl: './authors.css',
  templateUrl: './authors.html',
})
export class Authors {
  authors: UserModel[] | undefined;

  private authorService = inject(AuthorService);

  ngOnInit(): void {
    this.getData()
  }  

  getData(){
    this.authors = this.authorService.getData();
  }
}
