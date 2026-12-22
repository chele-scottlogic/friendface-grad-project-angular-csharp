import { TestBed } from '@angular/core/testing';
import { PostService } from './post.service';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { PostCreationDTO } from '../types/post-creation-dto';
import mockPostData from './helpers/post.service.helper';

describe('PostServiceHTTP', () => {
    let service: PostService;
    let httpMock: HttpTestingController;
    const API_URL = 'http://localhost:5058/Post';

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                PostService,
                provideHttpClient(),
                provideHttpClientTesting()
            ]
        });

        service = TestBed.inject(PostService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        // Ensures the requests made are handled, else fails.
        httpMock.verify();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should make GET request using fetchPosts and return data', () => {
        service.fetchPosts();

        const req = httpMock.expectOne(API_URL);
        expect(req.request.method).toEqual('GET');
        req.flush(mockPostData);

        expect(service.dataSignal()).toEqual(mockPostData);
    });


    it('should throw error when GET fails using fetchPosts', () => {
        jest.spyOn(console, 'error').mockImplementation();
        service.fetchPosts();

        httpMock.expectOne(API_URL).flush('Server error', { status: 500, statusText: 'Server Error' });

        expect(console.error).toHaveBeenCalled();
    });

    it('should make GET request using fetchPostsByUser', () => {

        const userId = "d718b002-d127-47bf-bb46-58145062e6e9";

        service.fetchPostsByUser(userId);

        const req = httpMock.expectOne(API_URL + "/user/" + userId);
        expect(req.request.method).toEqual('GET');
        req.flush(mockPostData);
    });


    it('should throw error when GET fails using fetchPostsByUser', () => {
        jest.spyOn(console, 'error').mockImplementation();
        const userId = "d718b002-d127-47bf-bb46-58145062e6e9";

        service.fetchPostsByUser(userId);

        httpMock.expectOne(API_URL + "/user/" + userId).flush('Server error', { status: 500, statusText: 'Server Error' });

        expect(console.error).toHaveBeenCalled();
    });

    it('should make GET request using fetchPostById', () => {

        const postId = "29f48523-d43f-4618-91fe-d7f034ab3257";

        service.fetchPostById(postId);

        const req = httpMock.expectOne(API_URL + "/" + postId);
        expect(req.request.method).toEqual('GET');
        req.flush(mockPostData);
    });


    it('should throw error when GET fails using fetchPostById', () => {
        jest.spyOn(console, 'error').mockImplementation();
        const postId = "29f48523-d43f-4618-91fe-d7f034ab3257";

        service.fetchPostById(postId);

        httpMock.expectOne(API_URL + "/" + postId).flush('Server error', { status: 500, statusText: 'Server Error' });

        expect(console.error).toHaveBeenCalled();
    });

    it('should make POST request using addPost', () => {
        
        const postCreationDTO = mockPostCreationDTO();
        service.addPost(postCreationDTO);

        const req = httpMock.expectOne(API_URL);
        expect(req.request.method).toEqual('POST');
        expect(req.request.body).toEqual(postCreationDTO);
        req.flush(mockPostData);
    });

    it('should throw error when POST fails using addPost', () => {
        jest.spyOn(console, 'error').mockImplementation();
        const postCreationDTO = mockPostCreationDTO();
        service.addPost(postCreationDTO);

        httpMock.expectOne(API_URL).flush('Server error', { status: 500, statusText: 'Server Error' });

        expect(console.error).toHaveBeenCalled();
    });

    it('should make DELETE request using deletePost', () => {
        
        const userId = "d718b002-d127-47bf-bb46-58145062e6e9";
        service.deletePost(userId);

        const req = httpMock.expectOne(API_URL + "/" + userId);
        expect(req.request.method).toEqual('DELETE');
        req.flush(mockPostData);
    });

    it('should throw error when DELETE fails using deletePost', () => {
        jest.spyOn(console, 'error').mockImplementation();
        const userId = "d718b002-d127-47bf-bb46-58145062e6e9";
        service.deletePost(userId);

        httpMock.expectOne(API_URL + "/" + userId).flush('Server error', { status: 500, statusText: 'Server Error' });

        expect(console.error).toHaveBeenCalled();
    });

    it('should make PATCH request', () => {
        
        const userId = "d718b002-d127-47bf-bb46-58145062e6e9";
        const content = "CHANGE!";
        service.updatePost(userId, content);

        const req = httpMock.expectOne(API_URL + "/" + userId);
        expect(req.request.method).toEqual('PATCH');
        expect(req.request.body).toEqual(content);
        req.flush(mockPostData);
    });

    it('should throw error when PATCH fails', () => {
        jest.spyOn(console, 'error').mockImplementation();
        const userId = "d718b002-d127-47bf-bb46-58145062e6e9";
        const content = "CHANGE!";
        service.updatePost(userId, content);

        httpMock.expectOne(API_URL + "/" + userId).flush('Server error', { status: 500, statusText: 'Server Error' });

        expect(console.error).toHaveBeenCalled();
    });

  function mockPostCreationDTO(): PostCreationDTO {
        return { userId: crypto.randomUUID(), content: "Test" } as PostCreationDTO;
    }
});