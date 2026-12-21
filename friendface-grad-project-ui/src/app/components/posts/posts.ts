import { Component, computed, inject, input, Signal } from '@angular/core';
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

  posts: Signal<any[]>;
  constructor(private postService: PostService) {
    this.posts = this.postService.dataSignal;
  }
  ngOnInit(): void {
    // Fetch posts on component initialization
    // const authorId = this.authorId();
    // authorId ? this.postService.getPostsByAuthor(authorId) : this.postService.getAllPosts();
    this.postService.fetchPosts();
  }
}
