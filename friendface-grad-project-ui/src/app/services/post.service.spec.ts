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


  function mockPost(): PostModel {
        return <PostModel>{ id: crypto.randomUUID(), postedById: crypto.randomUUID(), date: "", content: "", likedBy: [] };
    }
});