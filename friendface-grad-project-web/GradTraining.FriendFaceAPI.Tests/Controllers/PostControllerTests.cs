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
        Post postA = new Post { content = "Hello", posted_by = Guid.NewGuid() };
        Post postB = new Post { content = "Hi!", posted_by = Guid.NewGuid() };

        IEnumerable<Post> expectedList = new List<Post> {postA, postB};

        var postServiceMock = new Mock<IPostService>();
        postServiceMock.Setup(m => m.GetAllPosts()).Returns(expectedList);
        
        var postController = new PostController(postServiceMock.Object);
        var result = postController.GetPosts().Result;

        var okResult = Assert.IsType<OkObjectResult>(result);

        Assert.Equal(expectedList, okResult.Value);
        postServiceMock.Verify(m => m.GetAllPosts(), Times.Once);
    }
}