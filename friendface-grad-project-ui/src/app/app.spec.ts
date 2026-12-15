import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { Welcome } from './components/welcome/welcome';
import { Authors } from './components/authors/authors';
import { AuthorProfile } from './components/author-profile/author-profile';
import { PostFeed } from './components/post-feed/post-feed';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });
});


describe('App Router Outlet', () => {
  let harness: RouterTestingHarness;
  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter(routes),
      ],
    });
    harness = await RouterTestingHarness.create();
  });
  it('should display welcome component for default route', async () => {
    const welcome = await harness.navigateByUrl('', Welcome);
    expect(welcome).toBeInstanceOf(Welcome);
  });
  it('should display posts component for posts route', async () => {
    const posts = await harness.navigateByUrl('/posts', PostFeed);
    expect(posts).toBeInstanceOf(PostFeed);
  });
  it('should display authors component for authors route', async () => {
    const authors = await harness.navigateByUrl('/authors', Authors);
    expect(authors).toBeInstanceOf(Authors);
  });
  it('should display authorprofile component for authors route with parameter', async () => {
    const authorProfile = await harness.navigateByUrl('/authors/d718b002-d127-47bf-bb46-58145062e6e9', AuthorProfile);
    expect(authorProfile).toBeInstanceOf(AuthorProfile);
  });
});