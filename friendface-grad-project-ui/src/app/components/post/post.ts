import {Component, inject, input} from '@angular/core';
import { PostModel } from '../../types/post-model';
import { PostService } from '../../services/post.service';

@Component({
  imports: [],
  selector: 'app-post',
  styleUrl: './post.css',
  templateUrl: './post.html',
})
export class Post {
  post = input.required<PostModel>();

  private postService = inject(PostService);

  

  deletePost(): void {
    // this.postService.deletePost(this.post().post_id);
  }
}
