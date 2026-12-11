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

      expect(service['data']).toContain(post);
  });

  it('should delete a post object', () => {
      const post = mockPost();
      service['data'].push(post);

      service.deletePost(post.id);

      expect(service['data'].includes(post)).toBeFalsy();
  });

  it('should not delete any post objects if the post does not exist', () => {

    const data = service['data'];
    
    expect(service.deletePost(crypto.randomUUID())).toBeFalsy();
    expect(service['data']).toEqual(data);

  });

  it('should update a post objects content', () => {
      const post = mockPost();
      const content = "Testing!";
      service['data'].push(post);

      service.updatePost(post.id, content);

      expect(post.content).toEqual(content);
  });

    it('should not update a post objects content if the post does not exist', () => {

      const content = "Changed!";
      const data = service['data'];
        
      expect(service.updatePost(crypto.randomUUID(), content)).toBeFalsy();
      expect(service['data']).toEqual(data);

  });

  it('should return a single post object by id', () => {
      const post = mockPost();
      service['data'].push(post);

      expect(service.getPostById(post.id)).toEqual(post);
  });

  it('should return undefined if post is not found by id', () => {

      expect(service.getPostById(crypto.randomUUID())).toEqual(undefined);
  });

  it('should return multiple posts by author', () => {
      const user = mockUser();
      const postA = mockUserPost(user.id);
      const postB = mockUserPost(user.id);
      const postC = mockUserPost(crypto.randomUUID());

      service['data'].push(postA, postB, postC);

      const expectedPosts = [postA, postB];

      expect(service.getPostsByAuthor(user.id)).toEqual(expectedPosts);
  });

  it('should return all posts', () => {
      const postA = mockPost();
      const postB = mockPost();
      const postC = mockPost();

      const expectedPosts = [postA, postB, postC];
      
      service['data'] = [postA, postB, postC];
      
      expect(service.getAllPosts()).toEqual(expectedPosts);
  });

  function mockPost(): PostModel {
        return { id: crypto.randomUUID(), postedById: crypto.randomUUID(), date: "", content: "", likedBy: [] } as PostModel;
    }

  function mockUserPost(postedById: string): PostModel {
        return { id: crypto.randomUUID(), postedById: postedById, date: "", content: "", likedBy: [] } as PostModel;
    }

  function mockUser(): UserModel {
        return { id: crypto.randomUUID(), name: "", avatar: "" } as UserModel;
    }
});