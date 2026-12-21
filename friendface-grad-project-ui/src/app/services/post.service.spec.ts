import { TestBed } from '@angular/core/testing';
import { PostService } from './post.service';
import { provideHttpClientTesting, HttpTestingController, HttpClientTestingModule } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { PostCreationDTO } from '../types/post-creation-dto';
import { PostModel } from '../types/post-model';
import { UserModel } from '../types/user-model';

describe('PostServiceHTTP', () => {
    let service: PostService;
    let httpMock: HttpTestingController;
    const API_URL = 'http://localhost:5058/Post';
    const mockData = [
    {
      post_id: '29f48523-d43f-4618-91fe-d7f034ab3257',
      posted_by: 'd718b002-d127-47bf-bb46-58145062e6e9', // Kevin
      date: "07/12/2026 11:22",
      content: "Bello!",
      likedBy: []
    },
    {
      post_id: 'e0ee996b-043b-4740-9327-eb51181b9467',
      posted_by: 'facb78cf-39b1-450e-98d9-348fc70e0365', // Bob
      date: "07/12/2026 11:22",
      content: "Minion.",
      likedBy: []
    },
    {
      post_id: '7e1370ef-7789-44d4-a628-018dc858eadf',
      posted_by: 'f7a7d43a-ff5a-43a7-b18f-1f648fc9aa09', // Stuart
      date: "07/12/2026 11:22",
      content: "Banana!",
      likedBy: []
    },
  ];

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
        req.flush(mockData);

        expect(service.dataSignal()).toEqual(mockData);
    });


    it('should throw error when GET fails using fetchPosts', () => {
        jest.spyOn(console, 'error').mockImplementation(() => {});
        service.fetchPosts();

        httpMock.expectOne(API_URL).flush('Server error', { status: 500, statusText: 'Server Error' });

        expect(console.error).toHaveBeenCalled();
    });

    it('should make GET request using fetchPostsByUser', () => {

        const userId = "d718b002-d127-47bf-bb46-58145062e6e9";

        service.fetchPostsByUser(userId);

        const req = httpMock.expectOne(API_URL + "/user/" + userId);
        expect(req.request.method).toEqual('GET');
        req.flush(mockData);
    });


    it('should throw error when GET fails using fetchPostsByUser', () => {
        jest.spyOn(console, 'error').mockImplementation(() => {});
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
        req.flush(mockData);
    });


    it('should throw error when GET fails using fetchPostById', () => {
        jest.spyOn(console, 'error').mockImplementation(() => {});
        const postId = "29f48523-d43f-4618-91fe-d7f034ab3257";

        service.fetchPostById(postId);

        httpMock.expectOne(API_URL + "/" + postId).flush('Server error', { status: 500, statusText: 'Server Error' });

        expect(console.error).toHaveBeenCalled();
    });

    it('should make POST request using addPost', () => {
        
        var postCreationDTO = mockPostCreationDTO();
        service.addPost(postCreationDTO);

        const req = httpMock.expectOne(API_URL);
        expect(req.request.method).toEqual('POST');
        expect(req.request.body).toEqual(postCreationDTO);
        req.flush(mockData);
    });

    it('should throw error when POST fails using addPost', () => {
        jest.spyOn(console, 'error').mockImplementation(() => {});
        var postCreationDTO = mockPostCreationDTO();
        service.addPost(postCreationDTO);

        httpMock.expectOne(API_URL).flush('Server error', { status: 500, statusText: 'Server Error' });

        expect(console.error).toHaveBeenCalled();
    });

    it('should make DELETE request using deletePost', () => {
        
        const userId = "d718b002-d127-47bf-bb46-58145062e6e9";
        service.deletePost(userId);

        const req = httpMock.expectOne(API_URL + "/" + userId);
        expect(req.request.method).toEqual('DELETE');
        req.flush(mockData);
    });

    it('should throw error when DELETE fails using deletePost', () => {
        jest.spyOn(console, 'error').mockImplementation(() => {});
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
        req.flush(mockData);
    });

    it('should throw error when PATCH fails', () => {
        jest.spyOn(console, 'error').mockImplementation(() => {});
        const userId = "d718b002-d127-47bf-bb46-58145062e6e9";
        const content = "CHANGE!";
        service.updatePost(userId, content);

        httpMock.expectOne(API_URL + "/" + userId).flush('Server error', { status: 500, statusText: 'Server Error' });

        expect(console.error).toHaveBeenCalled();
    });

  function mockPostCreationDTO(): PostCreationDTO {
        return { userId: crypto.randomUUID(), content: "Test" } as PostCreationDTO;
    }

  function mockPost(): PostModel {
        return { post_id: crypto.randomUUID(), posted_by: crypto.randomUUID(), date: "", content: "", likedBy: [] } as PostModel;
    }

  function mockUserPost(postedById: string, content: string): PostModel {
        return { post_id: crypto.randomUUID(), posted_by: postedById, date: "", content: "", likedBy: [] } as PostModel;
    }

  function mockUser(): UserModel {
        return { id: crypto.randomUUID(), name: "", avatar: "" } as UserModel;
    }
});

// describe('PostService', () => {
//   let service: PostService;
//   const httpMock = {get: jest.fn(() => of(dataMock))}

//   it('should be created', () => {
//     TestBed.configureTestingModule({});
//     service = TestBed.inject(PostService);
//     expect(service).toBeTruthy();
//   });

//   it('should add a post object', () => {
      
//       const post = mockPost();
      
//       const mockHttpClient = jest.stub()
//       mockHttpClient.get = jest.fn()
//       const postService = new PostService(mockHttpClient)

//       const x = postService.fetchPosts()




//       const mockPostService = {
//         fetchPosts: jest.fn().mockReturnValue([post]),
//         addPost: jest.fn()
//       };

//       TestBed.configureTestingModule({
//         providers: [
//           { provide: PostService, useValue: mockPostService }
//         ],
//       });

//       const postCreationDTO = mockPostCreationDTO();

//       mockPostService.addPost(postCreationDTO);

//       expect(mockPostService.fetchPosts()).toContain(post);
//   });

//   it('should delete a post object', () => {
//       const post = mockPost();
//       service.posts().push(post);

//       service.deletePost(post.post_id);

//       expect(service.posts().includes(post)).toBeFalsy();
//   });

//   it('should not delete any post objects if the post does not exist', () => {

//     const data = service.posts();
    
//     expect(service.deletePost(crypto.randomUUID())).toBeFalsy();
//     expect(service.posts()).toEqual(data);

//   });

//   it('should update a post objects content', () => {
//       const post = mockPost();
//       const content = "Testing!";
//       service.posts().push(post);

//       service.updatePost(post.post_id, content);

//       expect(post.content).toEqual(content);
//   });

//     it('should not update a post objects content if the post does not exist', () => {

//       const content = "Changed!";
//       const data = service.posts();
        
//       expect(service.updatePost(crypto.randomUUID(), content)).toBeFalsy();
//       expect(service.posts()).toEqual(data);

//   });

//   it('should return a single post object by id', () => {
//       const post = mockPost();
//       service.posts().push(post);

//       expect(service.getPostById(post.post_id)).toEqual(post);
//   });

//   it('should return undefined if post is not found by id', () => {

//       expect(service.getPostById(crypto.randomUUID())).toEqual(undefined);
//   });

//   it('should return multiple posts by author', () => {
//       const user = mockUser();
//       const postA = mockUserPost(user.id);
//       const postB = mockUserPost(user.id);
//       const postC = mockUserPost(crypto.randomUUID());

//       service.posts().push(postA, postB, postC);

//       const expectedPosts = [postA, postB];

//       expect(service.getPostsByAuthor(user.id)).toEqual(expectedPosts);
//   });

//   it('should return all posts', () => {
//       const postA = mockPost();
//       const postB = mockPost();
//       const postC = mockPost();

//       const mockPostService = {
//         fetchPosts: jest.fn().mockReturnValue([postA, postB, postC]),
//       };

//       TestBed.configureTestingModule({
//         providers: [
//           { provide: PostService, useValue: mockPostService }
//         ],
//       });
            
//       expect(mockPostService.fetchPosts()).toContain(postA);
//       expect(mockPostService.fetchPosts()).toContain(postB);
//       expect(mockPostService.fetchPosts()).toContain(postC);
//   });

//   function mockPostCreationDTO(): PostCreationDTO {
//         return { userId: crypto.randomUUID(), content: "Test" } as PostCreationDTO;
//     }

//   function mockPost(): PostModel {
//         return { post_id: crypto.randomUUID(), posted_by: crypto.randomUUID(), date: "", content: "", likedBy: [] } as PostModel;
//     }

//   function mockUserPost(postedById: string): PostModel {
//         return { post_id: crypto.randomUUID(), posted_by: postedById, date: "", content: "", likedBy: [] } as PostModel;
//     }

//   function mockUser(): UserModel {
//         return { id: crypto.randomUUID(), name: "", avatar: "" } as UserModel;
//     }
// });