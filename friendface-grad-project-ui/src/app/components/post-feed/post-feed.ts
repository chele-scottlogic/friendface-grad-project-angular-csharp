import { Component } from '@angular/core';
import { Posts } from '../posts/posts';
import { PostNew } from '../post-new/post-new';

@Component({
  imports: [Posts, PostNew],
  selector: 'app-post-feed',
  styleUrl: './post-feed.css',
  templateUrl: './post-feed.html',
})
export class PostFeed {}
