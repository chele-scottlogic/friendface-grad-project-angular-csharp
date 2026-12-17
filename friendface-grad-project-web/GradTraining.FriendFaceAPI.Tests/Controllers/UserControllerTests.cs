using Moq;
using GradTraining.FriendFaceAPI.Services;
using GradTraining.FriendFaceAPI.Controllers;
using GradTraining.FriendFaceAPI.Models;
using Microsoft.AspNetCore.Mvc;

namespace GradTraining.FriendFaceAPI.Tests.Controllers;

public class UserControllerTests
{
    [Fact]
    public void GetAllUsers_returnsUserList()
    {
        var userNameA = "Bob";
        User userA = new User { name = userNameA, avatar = "#F5F5F5" };
        var userNameB = "Stuart";
        User userB = new User { name = userNameB, avatar = "#F5F5F5" };

        IEnumerable<User> expectedList = new List<User> {userA, userB};

        var userServiceMock = new Mock<IUserService>();
        userServiceMock.Setup(m => m.GetAllUsers()).Returns(expectedList);
        
        var userController = new UserController(userServiceMock.Object);
        var result = userController.GetUsers().Result;

        var okResult = Assert.IsType<OkObjectResult>(result);

        Assert.Equal(expectedList, okResult.Value);
        userServiceMock.Verify(m => m.GetAllUsers(), Times.Once);
    }

    [Fact]
    public void GetUserById_returnsSingleUser()
    {
        var userIdA = Guid.NewGuid();
        var userNameA = "Bob";
        User userA = new User { user_id = userIdA, name = userNameA, avatar = "#F5F5F5" };

        var userServiceMock = new Mock<IUserService>();
        userServiceMock.Setup(m => m.GetUserById(userIdA)).Returns(userA);
        
        var userController = new UserController(userServiceMock.Object);
        var result = userController.GetUserById(userIdA).Result;

        var okResult = Assert.IsType<OkObjectResult>(result);

        Assert.Equal(userA, okResult.Value);
        userServiceMock.Verify(m => m.GetUserById(userIdA), Times.Once);
    }

    [Fact]
    public void GetUserById_invalidUser_throwsNotFoundException()
    {
        var id = Guid.NewGuid();

        var userServiceMock = new Mock<IUserService>();
        userServiceMock.Setup(m => m.GetUserById(id)).Returns(() => null);
        
        var userController = new UserController(userServiceMock.Object);
        var result = userController.GetUserById(id).Result;

        Assert.IsType<NotFoundResult>(result);
        userServiceMock.Verify(m => m.GetUserById(id), Times.Once);
    }

    [Fact]
    public void AddUser_validInput_returnStatus201()
    {
        var name = "Kevin";
        var avatar = "#F5F5F5";
        UserCreationDTO userCreationDTO = new UserCreationDTO { Name = name, Avatar = avatar };

        var userServiceMock = new Mock<IUserService>();
        
        var userController = new UserController(userServiceMock.Object);
        var result = userController.AddUser(userCreationDTO).Result;

        Assert.IsType<OkObjectResult>(result);
        userServiceMock.Verify(m => m.AddUser(It.IsAny<User>()), Times.Once);
    }

    [Theory]
    [InlineData("", "")]
    [InlineData("", "#F5F5F5")]
    [InlineData("   ", "#F5F5F5")]
    [InlineData(null, "#F5F5F5")]
    [InlineData("Kevin", "")]
    [InlineData("Kevin", "   ")]
    [InlineData("Kevin", null)]   
    public void AddUser_invalidInput_throwsBadRequestException(string? name, string? avatar)
    {
        User user = new User { name = name!, avatar = avatar! };
        UserCreationDTO userCreationDTO = new UserCreationDTO { Name = name!, Avatar = avatar! };

        var userServiceMock = new Mock<IUserService>();
        
        var userController = new UserController(userServiceMock.Object);
        var result = userController.AddUser(userCreationDTO).Result;

        Assert.IsType<BadRequestResult>(result);
        userServiceMock.Verify(m => m.AddUser(It.IsAny<User>()), Times.Never);
    }

    
}
