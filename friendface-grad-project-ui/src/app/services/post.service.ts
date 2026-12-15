import { Service, signal } from '@angular/core';
import { PostModel } from '../types/post-model';
import { UUID } from './uuid.type';

@Service()
export class PostService {
  private readonly _posts = signal<PostModel[]>([
    {
      id: '29f48523-d43f-4618-91fe-d7f034ab3257',
      postedById: 'd718b002-d127-47bf-bb46-58145062e6e9', // Kevin
      date: "07/12/2026 11:22",
      content: "Bello!",
      likedBy: []
    },
    {
      id: 'e0ee996b-043b-4740-9327-eb51181b9467',
      postedById: 'facb78cf-39b1-450e-98d9-348fc70e0365', // Bob
      date: "07/12/2026 11:22",
      content: "Minion.",
      likedBy: []
    },
    {
      id: '7e1370ef-7789-44d4-a628-018dc858eadf',
      postedById: 'f7a7d43a-ff5a-43a7-b18f-1f648fc9aa09', // Stuart
      date: "07/12/2026 11:22",
      content: "Banana!",
      likedBy: []
    },
  ])

  readonly posts = this._posts.asReadonly();

  addPost(item: PostModel): void {
    this._posts.update(posts => [...posts, item]);
  }

  deletePost(id: UUID): boolean {
    if (!this._posts().some(post => post.id === id)) return false;
    this._posts.update(posts => posts.filter(post => post.id !== id));
    return true;
  }

  updatePost(id: UUID, content: string): boolean {
    const post = this._posts().find(post => post.id === id);
    if (post == null) return false;
    post.content = content;
    this._posts.update(posts => [...posts]);
    return true;
  }

  getPostById(id: UUID | null): PostModel | undefined {
    return id != null ? this._posts().find(post => post.id === id) : undefined;
  }

  getPostsByAuthor(authorId: UUID): PostModel[] {
    return this._posts().filter(post => post.postedById === authorId);
  }

  getAllPosts(): PostModel[] {
    return this._posts();
  }
}
