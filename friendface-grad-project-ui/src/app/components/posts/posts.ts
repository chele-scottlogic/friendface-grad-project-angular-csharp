import { Component, inject, input, OnInit, Signal } from '@angular/core';
import { Post } from '../post/post';
import { PostService } from '../../services/post.service';
import { UUID } from '../../services/uuid.type';
import { PostModel } from '../../types/post-model';

@Component({
  imports: [Post],
  selector: 'app-posts',
  styleUrl: './posts.css',
  templateUrl: './posts.html',
})
export class Posts implements OnInit {

  authorId = input<UUID>();

  postService = inject(PostService);

  posts: Signal<PostModel[]>;
  constructor() {
    this.posts = this.postService.dataSignal;
  }

  ngOnInit(): void {
    // Fetch posts on component initialization
    const authorId = this.authorId();
    if(authorId) {
      this.postService.fetchPostsByUser(authorId) 
     } else {
      this.postService.fetchPosts();
     }
  }
}
