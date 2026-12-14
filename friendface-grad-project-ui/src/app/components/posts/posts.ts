import { Component, inject, OnInit, input } from '@angular/core';
import { PostModel } from '../../types/post-model';
import { Post } from '../post/post';
import { PostService } from '../../services/post.service';
import { UUID } from '../../services/uuid.type';

@Component({
  imports: [Post],
  selector: 'app-posts',
  styleUrl: './posts.css',
  templateUrl: './posts.html',
})
export class Posts {

  authorId = input<UUID>();

  private postService = inject(PostService);
  readonly posts = this.postService.posts;
}
