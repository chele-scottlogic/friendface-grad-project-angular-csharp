import {Component, inject, OnInit } from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import { AuthorService } from '../../services/author-service';
import { UserModel } from '../../types/user-model';
import { Posts } from '../posts/posts';

@Component({
  imports: [Posts],
  selector: 'app-author-profile',
  styleUrl: './author-profile.css',
  templateUrl: './author-profile.html',
})
export class AuthorProfile implements OnInit {
  author: UserModel | undefined;

  private activatedRoute = inject(ActivatedRoute);
  private authorService = inject(AuthorService);

  ngOnInit(): void {
    this.getData()
  }  

  getData(){
    const authorId = this.activatedRoute.snapshot.paramMap.get('id');
    this.author = this.authorService.getUserById(authorId);
  }

}
