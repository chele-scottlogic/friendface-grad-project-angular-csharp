import { Component } from '@angular/core';
import { PostModel } from '../../types/post-model';

@Component({
  imports: [],
  selector: 'app-posts',
  styleUrl: './posts.css',
  templateUrl: './posts.html',
})
export class Posts {
  posts: PostModel[] = [
    {
      id: '29f48523-d43f-4618-91fe-d7f034ab3257',
      postedById: 'd718b002-d127-47bf-bb46-58145062e6e9', // Kevin
      date: "Mon Dec 07 2026 10:52:41 GMT+0000 (GMT+00:00)",
      content: "Bello!",
      likedBy: []
    },
    {
      id: 'e0ee996b-043b-4740-9327-eb51181b9467',
      postedById: 'facb78cf-39b1-450e-98d9-348fc70e0365', // Bob
      date: "Mon Dec 07 2026 10:52:41 GMT+0000 (GMT+00:00)",
      content: "Minion.",
      likedBy: []
    },
    {
      id: '7e1370ef-7789-44d4-a628-018dc858eadf',
      postedById: 'f7a7d43a-ff5a-43a7-b18f-1f648fc9aa09', // Stuart
      date: "Mon Dec 07 2026 10:52:41 GMT+0000 (GMT+00:00)",
      content: "Banana!",
      likedBy: []
    },
  ]
}
