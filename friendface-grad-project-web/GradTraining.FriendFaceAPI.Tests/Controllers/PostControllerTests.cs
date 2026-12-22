using GradTraining.FriendFaceAPI.Controllers;
using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Services;
using Microsoft.AspNetCore.Mvc;
using Moq;

namespace GradTraining.FriendFaceAPI.Tests.Controllers;

public class PostControllerTests
{
    [Fact]
    public void GetAllPosts_returnsPostList()
    {
        Post postA = new Post { content = "Hello", PostedBy = Guid.NewGuid() };
        Post postB = new Post { content = "Hi!", PostedBy = Guid.NewGuid() };

        IEnumerable<Post> expectedList = new List<Post> {postA, postB};

        var postServiceMock = new Mock<IPostService>();
        postServiceMock.Setup(m => m.GetAllPosts()).Returns(expectedList);
        
        var postController = new PostController(postServiceMock.Object);
        var result = postController.GetPosts().Result;

        var okResult = Assert.IsType<OkObjectResult>(result);

        Assert.Equal(expectedList, okResult.Value);
        postServiceMock.Verify(m => m.GetAllPosts(), Times.Once);
    }

    [Fact]
    public void GetPostById_returnsSinglePost()
    {
        var postId = Guid.NewGuid();

        Post postA = new Post { PostId = postId, content = "Hello", PostedBy = Guid.NewGuid() };

        var postServiceMock = new Mock<IPostService>();
        postServiceMock.Setup(m => m.GetPostById(postId)).Returns(postA);
        
        var postController = new PostController(postServiceMock.Object);
        var result = postController.GetPostById(postId).Result;

        var okResult = Assert.IsType<OkObjectResult>(result);

        Assert.Equal(postA, okResult.Value);
        postServiceMock.Verify(m => m.GetPostById(postId), Times.Once);
    }

    [Fact]
    public void GetPostsByUser_returnsPostList()
    {
        var userId = Guid.NewGuid();

        var postIdA = Guid.NewGuid();
        Post postA = new Post { PostId = postIdA, content = "Hello", PostedBy = userId };

        var postIdB = Guid.NewGuid();
        Post postB = new Post { PostId = postIdB, content = "Hi!", PostedBy = userId };

        IEnumerable<Post> expectedList = new List<Post> {postA, postB};

        var postServiceMock = new Mock<IPostService>();
        postServiceMock.Setup(m => m.GetPostsByUser(userId)).Returns(expectedList);
        
        var postController = new PostController(postServiceMock.Object);
        var result = postController.GetPostsByUser(userId).Result;

        var okResult = Assert.IsType<OkObjectResult>(result);

        Assert.Equal(expectedList, okResult.Value);
        postServiceMock.Verify(m => m.GetPostsByUser(userId), Times.Once);
    }

    [Fact]
    public void GetPostById_invalidPost_throwsNotFoundException()
    {
        var id = Guid.NewGuid();

        var postServiceMock = new Mock<IPostService>();
        postServiceMock.Setup(m => m.GetPostById(id)).Returns(() => null);
        
        var postController = new PostController(postServiceMock.Object);
        var result = postController.GetPostById(id).Result;

        Assert.IsType<NotFoundResult>(result);
        postServiceMock.Verify(m => m.GetPostById(id), Times.Once);
    }

    [Fact]
    public void AddPost_validInput_returnStatus201()
    {
        PostCreationDTO postCreationDTO = new PostCreationDTO(Content: "Testing!", UserId: Guid.NewGuid());

        var postServiceMock = new Mock<IPostService>();
        
        var postController = new PostController(postServiceMock.Object);
        var result = postController.AddPost(postCreationDTO).Result;

        Assert.IsType<OkObjectResult>(result);
        postServiceMock.Verify(m => m.AddPost(It.IsAny<Post>()), Times.Once);
    }

    [Theory]
    [InlineData("")]
    [InlineData("   ")]
    [InlineData(null)]
    public void AddPost_invalidInput_throwsBadRequestException(string? content)
    {
        Post post = new Post { content = content! };
        PostCreationDTO postCreationDTO = new PostCreationDTO(Content: content!, UserId: Guid.NewGuid());

        var postServiceMock = new Mock<IPostService>();
        
        var postController = new PostController(postServiceMock.Object);
        var result = postController.AddPost(postCreationDTO).Result;

        Assert.IsType<BadRequestResult>(result);
        postServiceMock.Verify(m => m.AddPost(It.IsAny<Post>()), Times.Never);
    }
}