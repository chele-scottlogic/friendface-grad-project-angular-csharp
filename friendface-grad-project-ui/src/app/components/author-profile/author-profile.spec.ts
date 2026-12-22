import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuthorProfile } from './author-profile';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { AuthorService } from '../../services/author.service';
import { UserModel } from '../../types/user-model';
import { PostModel } from '../../types/post-model';
import { PostService } from '../../services/post.service';
import { signal } from '@angular/core';

describe('AuthorProfile', () => {
  let component: AuthorProfile;
  let fixture: ComponentFixture<AuthorProfile>;

  it('should create', async () => {
    await TestBed.configureTestingModule({
      imports: [AuthorProfile],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(AuthorProfile);
    component = fixture.componentInstance;
    await fixture.whenStable();

    expect(component).toBeTruthy();
  });

  it('should display user information from route parameters', async () => {

    const user = mockUser("James");

    const mockAuthorService = {
      getUserById: jest.fn().mockReturnValue(user),
    };

    TestBed.configureTestingModule({
      imports: [AuthorProfile],
      providers: [provideRouter([{ path: 'authors/:id', component: AuthorProfile }]),
      { provide: AuthorService, useValue: mockAuthorService }
      ],
    });

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/authors/' + user.id);

    expect(harness.routeNativeElement?.textContent).toContain('James');
    expect(mockAuthorService.getUserById).toHaveBeenCalledWith(user.id);
  });

  it('should only display posts made by a specified author', async () => {
    const user = mockUser("James");
    const post = mockPost("Hello!");

    const mockAuthorService = {
      getUserById: jest.fn().mockReturnValue(user),
    };

    const mockPostService = {
      dataSignal: signal([
        {
          post_id: post.post_id,
          posted_by: user.id, // James
          date: "07/12/2026 11:22",
          content: "Hello!",
          likedBy: []
        }
      ]),
      fetchPosts: jest.fn().mockReturnValue([]),
      fetchPostsByUser: jest.fn().mockReturnValue(post)
    };

    TestBed.configureTestingModule({
      imports: [AuthorProfile],
      providers: [provideRouter([{ path: 'authors/:id', component: AuthorProfile }]),
      { provide: AuthorService, useValue: mockAuthorService },
      { provide: PostService, useValue: mockPostService }
      ],
    });

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/authors/' + user.id);

    expect(harness.routeNativeElement?.textContent).toContain('Hello!');
    expect(mockPostService.fetchPostsByUser).toHaveBeenCalledWith(user.id);
  });

  function mockPost(content: string): PostModel {
    return { post_id: crypto.randomUUID(), posted_by: crypto.randomUUID(), date: "", content: content, likedBy: [] } as PostModel;
  }

  function mockUser(name: string): UserModel {
    return { id: crypto.randomUUID(), name: name, avatar: "" } as UserModel;
  }
});
