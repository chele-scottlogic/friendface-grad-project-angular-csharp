import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuthorProfile } from './author-profile';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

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
    TestBed.configureTestingModule({
      imports: [AuthorProfile],
      providers: [provideRouter([{path: 'authors/:id', component: AuthorProfile}])],
    });

    fixture = TestBed.createComponent(AuthorProfile);
    component = fixture.componentInstance;
    await fixture.whenStable();

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/authors/d718b002-d127-47bf-bb46-58145062e6e9');

    expect(harness.routeNativeElement?.textContent).toContain('Kevin');

  });
});
