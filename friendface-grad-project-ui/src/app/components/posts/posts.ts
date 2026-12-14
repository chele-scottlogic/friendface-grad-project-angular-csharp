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
export class Posts implements OnInit {
  posts: PostModel[] | undefined;

  authorId = input<UUID>();

  private postService = inject(PostService);

  ngOnInit(): void {
    this.getData();
  }  

  getData(){
    const uuid = this.authorId();
    this.posts = uuid !== undefined
      ? this.postService.getPostsByAuthor(uuid)
      : this.postService.getAllPosts();
  }
}
