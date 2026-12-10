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
      let post = mockPost();

      service.addPost(post);

      expect(service['data']).toContain(post);
  });

  it('should delete a post object', () => {
      let post = mockPost();
      service['data'].push(post);

      service.deletePost(post.id);

      expect(service['data'].includes(post)).toBeFalsy();
  });

  it('should update a post objects content', () => {
      let post = mockPost();
      let content = "Testing!";
      service['data'].push(post);

      service.updatePost(post.id, content);

      expect(post.content).toEqual(content);
  });

  it('should return a single post object by id', () => {
      let post = mockPost();
      service['data'].push(post);

      expect(service.getPostById(post.id)).toEqual(post);
  });

  it('should return undefined if post is not found by id', () => {

      expect(service.getPostById(crypto.randomUUID())).toEqual(undefined);
  });

  it('should return multiple posts by author', () => {
      let user = mockUser();
      let postA = mockUserPost(user.id);
      let postB = mockUserPost(user.id);
      let postC = mockUserPost(crypto.randomUUID());

      service['data'].push(postA, postB, postC);

      let expectedPosts = [postA, postB];

      expect(service.getPostsByAuthor(user.id)).toEqual(expectedPosts);
  });

    it('should return all posts', () => {
      let postA = mockPost();
      let postB = mockPost();
      let postC = mockPost();

      let expectedPosts = [postA, postB, postC];
      
      service['data'].push(postA, postB, postC);
      
      expect(service.getAllPosts()).toContain(expectedPosts);
  });

  function mockPost(): PostModel {
        return <PostModel>{ id: crypto.randomUUID(), postedById: crypto.randomUUID(), date: "", content: "", likedBy: [] };
    }

  function mockUserPost(postedById: string): PostModel {
        return <PostModel>{ id: crypto.randomUUID(), postedById: postedById, date: "", content: "", likedBy: [] };
    }

  function mockUser(): UserModel {
        return <UserModel>{ id: crypto.randomUUID(), name: "", avatar: "" };
    }
});