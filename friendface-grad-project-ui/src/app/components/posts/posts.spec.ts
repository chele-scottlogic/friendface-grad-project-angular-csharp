import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Posts } from './posts';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideRouter } from '@angular/router';
import { PostModel } from '../../types/post-model';
import { PostService } from '../../services/post.service';

describe('Posts', () => {
  let component: Posts;
  let fixture: ComponentFixture<Posts>;

  it('should create', async () => {
    await TestBed.configureTestingModule({
      imports: [Posts],
    }).compileComponents();

    fixture = TestBed.createComponent(Posts);
    component = fixture.componentInstance;
    await fixture.whenStable();

    expect(component).toBeTruthy();
  });

  it('should display posts made by all authors', async () => {
    const posts = [mockPost("What's up!"), mockPost("Hello!"), mockPost("Hi!")];

    const mockPostService = {
      getAllPosts: jest.fn().mockReturnValue(posts),
    };

    TestBed.configureTestingModule({
      imports: [Posts],
      providers: [provideRouter([{path: 'posts', component: Posts}]),
        { provide: PostService, useValue: mockPostService }
      ],
    });
    
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/posts');

    const text = harness.routeNativeElement?.textContent ?? '';
    posts.forEach(post => expect(text).toContain(post.content));
    expect(mockPostService.getAllPosts).toHaveBeenCalledTimes(1);
  });

  function mockPost(content: string): PostModel {
          return { post_id: crypto.randomUUID(), posted_by: crypto.randomUUID(), date: "", content: content, likedBy: [] } as PostModel;
      }
});
