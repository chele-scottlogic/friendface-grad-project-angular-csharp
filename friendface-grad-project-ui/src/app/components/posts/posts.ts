import { Component, computed, inject, input } from '@angular/core';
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

  readonly posts = computed(() => {
    const authorId = this.authorId();
    return authorId ? this.postService.getPostsByAuthor(authorId) : this.postService.getAllPosts();
  });
}
