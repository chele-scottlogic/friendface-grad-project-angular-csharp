
using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Repositories;
using GradTraining.FriendFaceAPI.Services;
using Moq;

namespace GradTraining.FriendFaceAPI.Tests.Services;

public class PostServiceTests
{
    [Fact]
    public void GetPostById_existingId_returnsPost()
    {
        var id = Guid.NewGuid();
        var expectedPost = new Post { post_id = id, content = "Test Test", posted_by = Guid.NewGuid() };

        var postRepositoryMock = new Mock<IPostRepository>();
        postRepositoryMock.Setup(m => m.GetById(id)).Returns(expectedPost);

        var postService = new PostService(postRepositoryMock.Object);
        var actualPost = postService.GetPostById(id);

        Assert.Equal(expectedPost, actualPost);
        postRepositoryMock.Verify(m => m.GetById(id), Times.Once);
    }
}