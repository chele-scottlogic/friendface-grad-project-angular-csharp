
using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Repositories;
using GradTraining.FriendFaceAPI.Services;
using Moq;

namespace GradTraining.FriendFaceAPI.Tests.Services;

public class UserServiceTests
{
    [Fact]
    public void GetUserById_existingId_returnsUser()
    {
        var id = Guid.NewGuid();
        var expectedUser = new User { user_id = id, name = "Kevin" };

        var userRepositoryMock = new Mock<IUserRepository>();
        userRepositoryMock.Setup(m => m.GetById(id)).Returns(expectedUser);

        var userService = new UserService(userRepositoryMock.Object);
        var actualUser = userService.GetUserById(id);

        Assert.Equal(expectedUser, actualUser);
        userRepositoryMock.Verify(m => m.GetById(id), Times.Once);
    }

    [Fact]
    public void GetAllUsers_validUserList_returnAllUsers()
    {
        var userNameA = "Bob";
        User userA = new User { name = userNameA, avatar = "#F5F5F5" };
        var userNameB = "Stuart";
        User userB = new User { name = userNameB, avatar = "#F5F5F5" };

        IEnumerable<User> expectedList = new List<User> {userA, userB};

        var userRepositoryMock = new Mock<IUserRepository>();
        userRepositoryMock.Setup(m => m.GetUsers()).Returns(expectedList);

        var userService = new UserService(userRepositoryMock.Object);
        var actualList = userService.GetAllUsers();

        Assert.Equal(expectedList, actualList);
        userRepositoryMock.Verify(m => m.GetUsers(), Times.Once);
    }
}