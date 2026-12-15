import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PostNew } from './post-new';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PostService } from '../../services/post.service';
import { AuthorService } from '../../services/author.service';

describe('PostNew', () => {
  let component: PostNew;
  let fixture: ComponentFixture<PostNew>;

  it('should create', async () => {

    await TestBed.configureTestingModule({
      imports: [PostNew],
    }).compileComponents();

    fixture = TestBed.createComponent(PostNew);
    component = fixture.componentInstance;
    await fixture.whenStable();

    expect(component).toBeTruthy();
  });

  it('should create a new user and post', async () => {

    const mockAuthorService = {
      addData: jest.fn(),
    };

    const mockPostService = {
      addPost: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [PostNew],
      providers: [
        { provide: AuthorService, useValue: mockAuthorService },
        { provide: PostService, useValue: mockPostService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PostNew);
    component = fixture.componentInstance;
    await fixture.whenStable();
    fixture.detectChanges();

    const name = "Bob";
    const content = "Hello!";

    const nameInput = fixture.nativeElement.querySelector('#author') as HTMLInputElement;
    const contentInput = fixture.nativeElement.querySelector('textarea[name="content"]') as HTMLInputElement;

    nameInput.value = name;
    nameInput.dispatchEvent(new Event('input'));
    contentInput.value = content;
    contentInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();

    expect(mockAuthorService.addData).toHaveBeenCalledTimes(1);
    expect(mockAuthorService.addData).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'Bob' })
    );

    expect(mockPostService.addPost).toHaveBeenCalledTimes(1);
    expect(mockPostService.addPost).toHaveBeenCalledWith(
        expect.objectContaining({ content: 'Hello!', likedBy: [] })
    );

  });

  it('should return if input empty values', async () => {

    const mockAuthorService = {
      addData: jest.fn(),
    };

    const mockPostService = {
      addPost: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [PostNew],
      providers: [
        { provide: AuthorService, useValue: mockAuthorService },
        { provide: PostService, useValue: mockPostService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PostNew);
    component = fixture.componentInstance;
    await fixture.whenStable();
    fixture.detectChanges();

    const name = "";
    const content = "";

    const nameInput = fixture.nativeElement.querySelector('#author') as HTMLInputElement;
    const contentInput = fixture.nativeElement.querySelector('textarea[name="content"]') as HTMLInputElement;

    nameInput.value = name;
    nameInput.dispatchEvent(new Event('input'));
    contentInput.value = content;
    contentInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();

    expect(mockAuthorService.addData).not.toHaveBeenCalled();
    expect(mockPostService.addPost).not.toHaveBeenCalled();
  });

    it('should return if input whitespace values', async () => {

    const mockAuthorService = {
      addData: jest.fn(),
    };

    const mockPostService = {
      addPost: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [PostNew],
      providers: [
        { provide: AuthorService, useValue: mockAuthorService },
        { provide: PostService, useValue: mockPostService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PostNew);
    component = fixture.componentInstance;
    await fixture.whenStable();
    fixture.detectChanges();

    const name = "   ";
    const content = "   ";

    const nameInput = fixture.nativeElement.querySelector('#author') as HTMLInputElement;
    const contentInput = fixture.nativeElement.querySelector('textarea[name="content"]') as HTMLInputElement;

    nameInput.value = name;
    nameInput.dispatchEvent(new Event('input'));
    contentInput.value = content;
    contentInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();

    expect(mockAuthorService.addData).not.toHaveBeenCalled();
    expect(mockPostService.addPost).not.toHaveBeenCalled();
  });
});
