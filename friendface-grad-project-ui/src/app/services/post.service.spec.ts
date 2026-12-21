import { TestBed } from '@angular/core/testing';
import { PostService } from './post.service';
import { PostModel } from '../types/post-model';
import { UserModel } from '../types/user-model';

describe('PostService', () => {
  let service: PostService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PostService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add a post object', () => {
      const post = mockPost();

      service.addPost(post);

      expect(service.posts()).toContain(post);
  });

  it('should delete a post object', () => {
      const post = mockPost();
      service.posts().push(post);

      service.deletePost(post.post_id);

      expect(service.posts().includes(post)).toBeFalsy();
  });

  it('should not delete any post objects if the post does not exist', () => {

    const data = service.posts();
    
    expect(service.deletePost(crypto.randomUUID())).toBeFalsy();
    expect(service.posts()).toEqual(data);

  });

  it('should update a post objects content', () => {
      const post = mockPost();
      const content = "Testing!";
      service.posts().push(post);

      service.updatePost(post.post_id, content);

      expect(post.content).toEqual(content);
  });

    it('should not update a post objects content if the post does not exist', () => {

      const content = "Changed!";
      const data = service.posts();
        
      expect(service.updatePost(crypto.randomUUID(), content)).toBeFalsy();
      expect(service.posts()).toEqual(data);

  });

  it('should return a single post object by id', () => {
      const post = mockPost();
      service.posts().push(post);

      expect(service.getPostById(post.post_id)).toEqual(post);
  });

  it('should return undefined if post is not found by id', () => {

      expect(service.getPostById(crypto.randomUUID())).toEqual(undefined);
  });

  it('should return multiple posts by author', () => {
      const user = mockUser();
      const postA = mockUserPost(user.id);
      const postB = mockUserPost(user.id);
      const postC = mockUserPost(crypto.randomUUID());

      service.posts().push(postA, postB, postC);

      const expectedPosts = [postA, postB];

      expect(service.getPostsByAuthor(user.id)).toEqual(expectedPosts);
  });

  it('should return all posts', () => {
      const postA = mockPost();
      const postB = mockPost();
      const postC = mockPost();
      
      service.posts().push(postA, postB, postC);
      
      expect(service.getAllPosts()).toContain(postA);
      expect(service.getAllPosts()).toContain(postB);
      expect(service.getAllPosts()).toContain(postC);
  });

  function mockPost(): PostModel {
        return { post_id: crypto.randomUUID(), posted_by: crypto.randomUUID(), date: "", content: "", likedBy: [] } as PostModel;
    }

  function mockUserPost(postedById: string): PostModel {
        return { post_id: crypto.randomUUID(), posted_by: postedById, date: "", content: "", likedBy: [] } as PostModel;
    }

  function mockUser(): UserModel {
        return { id: crypto.randomUUID(), name: "", avatar: "" } as UserModel;
    }
});