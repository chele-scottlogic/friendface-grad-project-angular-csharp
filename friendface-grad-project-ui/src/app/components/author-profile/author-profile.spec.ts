import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuthorProfile } from './author-profile';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { AuthorService } from '../../services/author.service';
import { UserModel } from '../../types/user-model';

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

    const mockService = {
      getUserById: jest.fn().mockReturnValue(user),
    };

    TestBed.configureTestingModule({
      imports: [AuthorProfile],
      providers: [provideRouter([{path: 'authors/:id', component: AuthorProfile}]),
        { provide: AuthorService, useValue: mockService }
      ],
    });

    fixture = TestBed.createComponent(AuthorProfile);
    component = fixture.componentInstance;
    await fixture.whenStable();

    
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/authors/' + user.id);

    expect(harness.routeNativeElement?.textContent).toContain('James');

  });

  function mockUser(name: string): UserModel {
        return { id: crypto.randomUUID(), name: name, avatar: "" } as UserModel;
    }
});
