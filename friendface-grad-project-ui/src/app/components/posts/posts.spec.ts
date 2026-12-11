import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Posts } from './posts';
import { UserModel } from '../../types/user-model';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideRouter } from '@angular/router';
import { AuthorProfile } from '../author-profile/author-profile';
import { AuthorService } from '../../services/author.service';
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

  it('should only display posts made by an author if specified', async () => {
    const user = mockUser("James");
    const post = mockUserPost("Hello!");

    const mockAuthorService = {
      getUserById: jest.fn().mockReturnValue(user),
    };

    const mockPostService = {
      getPostsByAuthor: jest.fn().mockReturnValue([post]),
    };

    TestBed.configureTestingModule({
      imports: [AuthorProfile],
      providers: [provideRouter([{path: 'authors/:id', component: AuthorProfile}]),
        { provide: AuthorService, useValue: mockAuthorService },
        { provide: PostService, useValue: mockPostService }
      ],
    });
    
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/authors/' + user.id);

    expect(harness.routeNativeElement?.textContent).toContain('Hello!');
    expect(mockPostService.getPostsByAuthor).toHaveBeenCalledWith(user.id);
  });

  function mockUser(name: string): UserModel {
          return { id: crypto.randomUUID(), name: name, avatar: "" } as UserModel;
    }

  function mockUserPost(postedById: string): PostModel {
          return { id: crypto.randomUUID(), postedById: postedById, date: "", content: "", likedBy: [] } as PostModel;
      }
});
