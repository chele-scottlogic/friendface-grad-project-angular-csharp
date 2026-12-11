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
}
