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
export class Posts implements OnInit {
  posts: PostModel[] | undefined;

  private postService = inject(PostService);

  ngOnInit(): void {
    this.getData();
  }  

  getData(){
    this.posts = this.postService.getAllPosts();
  }
}
