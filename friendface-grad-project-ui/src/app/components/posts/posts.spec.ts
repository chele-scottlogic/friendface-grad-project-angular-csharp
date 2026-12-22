import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Posts } from './posts';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideRouter } from '@angular/router';
import { PostModel } from '../../types/post-model';
import { PostService } from '../../services/post.service';
import { signal } from '@angular/core';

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
    const posts = [mockPost("Bello!"), mockPost("Minion."), mockPost("Banana!")];

    const mockPostService = {
      dataSignal: signal([
        {
      postId: '29f48523-d43f-4618-91fe-d7f034ab3257',
      postedBy: 'd718b002-d127-47bf-bb46-58145062e6e9', // Kevin
      date: "07/12/2026 11:22",
      content: "Bello!",
      likedBy: []
    },
    {
      postId: 'e0ee996b-043b-4740-9327-eb51181b9467',
      postedBy: 'facb78cf-39b1-450e-98d9-348fc70e0365', // Bob
      date: "07/12/2026 11:22",
      content: "Minion.",
      likedBy: []
    },
    {
      postId: '7e1370ef-7789-44d4-a628-018dc858eadf',
      postedBy: 'f7a7d43a-ff5a-43a7-b18f-1f648fc9aa09', // Stuart
      date: "07/12/2026 11:22",
      content: "Banana!",
      likedBy: []
    }
    ]),
      fetchPosts: jest.fn().mockReturnValue(posts),
      fetchPostsByUser: jest.fn().mockReturnValue([])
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
    expect(mockPostService.fetchPosts).toHaveBeenCalledTimes(1);
  });

  function mockPost(content: string): PostModel {
          return { postId: crypto.randomUUID(), postedBy: crypto.randomUUID(), date: "", content: content, likedBy: [] } as PostModel;
      }
});
