import { Component, inject, OnInit } from '@angular/core';
import { PostModel } from '../../types/post-model';
import { Post } from '../post/post';
import { PostService } from '../../services/post.service';

@Component({
  imports: [Post],
  selector: 'app-posts',
  styleUrl: './posts.css',
  templateUrl: './posts.html',
})
export class Posts {

  private postService = inject(PostService);
  readonly posts = this.postService.posts;
}
