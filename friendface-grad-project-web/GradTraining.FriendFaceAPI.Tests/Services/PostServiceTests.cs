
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
        var userRepositoryMock = new Mock<IUserRepository>();
        postRepositoryMock.Setup(m => m.GetById(id)).Returns(expectedPost);

        var postService = new PostService(postRepositoryMock.Object, userRepositoryMock.Object);
        var actualPost = postService.GetPostById(id);

        Assert.Equal(expectedPost, actualPost);
        postRepositoryMock.Verify(m => m.GetById(id), Times.Once);
    }

    [Fact]
    public void GetPostsByUser_existingId_returnsPostList()
    {
        var userId = Guid.NewGuid();
        var user = new User { user_id = userId, name = "Bob", avatar = "#F5F5F5" };

        var postA = new Post { post_id = Guid.NewGuid(), content = "Shalom", posted_by = userId };
        var postB = new Post { post_id = Guid.NewGuid(), content = "Bish Bosh", posted_by = userId };

        IEnumerable<Post> expectedList = new List<Post> {postA, postB};

        var postRepositoryMock = new Mock<IPostRepository>();
        var userRepositoryMock = new Mock<IUserRepository>();
        userRepositoryMock.Setup(m => m.GetById(userId)).Returns(user);
        postRepositoryMock.Setup(m => m.GetPostsByUser(userId)).Returns(expectedList);

        var postService = new PostService(postRepositoryMock.Object, userRepositoryMock.Object);
        var actualList = postService.GetPostsByUser(userId);

        Assert.Equal(expectedList, actualList);
        postRepositoryMock.Verify(m => m.GetPostsByUser(userId), Times.Once);
    }

    [Fact]
    public void GetAllPosts_validPostList_returnAllPosts()
    {
        Post postA = new Post { content = "Test Test", posted_by = Guid.NewGuid() };
        Post postB = new Post { content = "Bing Bong", posted_by = Guid.NewGuid() };

        IEnumerable<Post> expectedList = new List<Post> {postA, postB};

        var postRepositoryMock = new Mock<IPostRepository>();
        var userRepositoryMock = new Mock<IUserRepository>();
        postRepositoryMock.Setup(m => m.GetPosts()).Returns(expectedList);

        var postService = new PostService(postRepositoryMock.Object, userRepositoryMock.Object);
        var actualList = postService.GetAllPosts();

        Assert.Equal(expectedList, actualList);
        postRepositoryMock.Verify(m => m.GetPosts(), Times.Once);
    }
}