import { TestBed } from '@angular/core/testing';
import { PostService } from './post.service';
import { PostModel } from '../types/post-model';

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

      expect(service.getAllPosts()).toContain(post);
  });

  it('should delete a post object', () => {
      let post = mockPost();
      service['data'].push(post);

      service.deletePost(post.id);

      expect(service.getAllPosts().includes(post)).toBeFalsy();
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

  function mockPost(): PostModel {
        return <PostModel>{ id: crypto.randomUUID(), postedById: crypto.randomUUID(), date: "", content: "", likedBy: [] };
    }
});