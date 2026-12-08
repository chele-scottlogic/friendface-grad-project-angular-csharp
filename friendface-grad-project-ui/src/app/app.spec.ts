import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { RouterTestingHarness } from '@angular/router/testing';
import { Authors } from './components/authors/authors';
import { Posts } from './components/posts/posts';
import { Welcome } from './components/welcome/welcome';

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
        provideRouter([
          {path: 'posts', component: Posts},
          {path: 'authors', component: Authors},
          {path: '', component: Welcome},

        ]),
      ],
    });
    harness = await RouterTestingHarness.create();
  });
  it('should display welcome component for default route', async () => {
    await harness.navigateByUrl('');
    expect(harness.routeNativeElement?.textContent).toContain('Welcome to FriendFace!');
  });
  it('should display posts component for posts route', async () => {
    await harness.navigateByUrl('/posts');
    expect(harness.routeNativeElement?.textContent).toContain('Posts');
  });
    it('should display authors component for authors route', async () => {
    await harness.navigateByUrl('/authors');
    expect(harness.routeNativeElement?.textContent).toContain('Authors');
  });
});