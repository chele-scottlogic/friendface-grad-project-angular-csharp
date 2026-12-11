import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Author } from './author';
import { provideRouter } from '@angular/router';

describe('Author', () => {
  let component: Author;
  let fixture: ComponentFixture<Author>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Author],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Author);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
