import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { PostService } from '../../services/post.service';
import { AuthorService } from '../../services/author.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-post-new',
  styleUrl: './post-new.css',
  templateUrl: './post-new.html',
})
export class PostNew {
  author = new FormControl('');
  content = new FormControl('');

  constructor(private postService: PostService) {}
  
  private authorService = inject(AuthorService);

  submitPost(): void {
    const authorValue = this.author.value;
    const contentValue = this.content.value;
      if(authorValue == null
      || contentValue == null) {
        console.error("Author/content in post form is null!")
        return;
      }
    
      if(authorValue.trim() == ""
      || contentValue.trim() == "") {
        console.error("Missing author/content in post form!")
        return;
      }

      const newUserId = crypto.randomUUID();

      this.authorService.addData({id: newUserId, name: authorValue, avatar: "#ffeb32"});
      // this.postService.addPost({post_id: crypto.randomUUID(), posted_by: newUserId, date: new Date().toLocaleDateString(), content: contentValue, likedBy: []});
      this.postService.addPost({userId: newUserId, content: contentValue});

      this.author.reset("");
      this.content.reset("");
  }
}
