import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-post-new',
  styleUrl: './post-new.css',
  templateUrl: './post-new.html',
})
export class PostNew {
  author = new FormControl('');
  content = new FormControl('');
  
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

      console.log("Name: " + authorValue + ", Content: " + contentValue);
  }
}
