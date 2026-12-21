import { Injectable, signal } from '@angular/core';
import { PostModel } from '../types/post-model';
import { UUID } from './uuid.type';
import { HttpClient } from '@angular/common/http';
import { catchError, EMPTY, of } from 'rxjs';
import { PostCreationDTO } from '../types/post-creation-dto';

@Injectable({
  providedIn: 'root',
})
export class PostService {

    private apiUrl = 'http://localhost:5058/Post';
    private readonly _posts = signal<PostModel[]>([]);
    readonly dataSignal = this._posts.asReadonly();
  
    constructor(private http: HttpClient) {}
  
    fetchPosts(): void {
      this.http.get<PostModel[]>(this.apiUrl).pipe(
        catchError(error => {
          console.error('Error fetching posts:', error);
          return of([]);
        })
      ).subscribe(posts => this._posts.set(posts));
    }

    fetchPostsByUser(userId: UUID): void {
      this.http.get<PostModel[]>(this.apiUrl + "/user/" + userId).pipe(
        catchError(error => {
          console.error('Error fetching posts:', error);
          return of([]);
        })
      ).subscribe(posts => this._posts.set(posts));
    }
  
    addPost(postCreationDTO: PostCreationDTO): void {
      this.http.post<PostModel>(this.apiUrl, postCreationDTO).pipe(
          catchError(error => {
              console.error('Error creating post:', error);
              return EMPTY;
          })
      ).subscribe(post => this._posts.update(posts => [...posts, post]));
    }

    deletePost(id: UUID): void {
      this.http.delete<PostModel>(this.apiUrl + "/" + id).pipe(
          catchError(error => {
              console.error('Error creating post:', error);
              return EMPTY;
          })
      ).subscribe(() => this._posts.update(posts => posts.filter(post => post.post_id !== id)));
    }

  // updatePost(id: UUID, content: string): boolean {
  //   // const post = this._posts().find(post => post.id === id);
  //   // if (post == null) return false;
  //   // post.content = content;
  //   // this._posts.update(posts => [...posts]);
  //   return true;
  // }

  // getPostById(id: UUID | null): PostModel | undefined {
  //   return id != null ? this._posts().find(post => post.post_id === id) : undefined;
  // }

  // getPostsByAuthor(authorId: UUID): PostModel[] {
  //   return this._posts().filter(post => post.posted_by === authorId);
  // }

  // getAllPosts(): PostModel[] {
  //   return this._posts();
  // }
}
