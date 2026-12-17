using System.ComponentModel.DataAnnotations;
using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Services;
using Microsoft.AspNetCore.Mvc;

namespace GradTraining.FriendFaceAPI.Controllers;

[ApiController]
[Route("[controller]")]
public class UserController : Controller
{
    private readonly IUserService _userService;

    public UserController(IUserService userService)
    {
        _userService = userService;
    }

    [HttpGet]
    public ActionResult<IEnumerable<User>> GetUsers()
    {
        return Ok(_userService.GetAllUsers());
    }

    [HttpGet("{userId}")]
    public ActionResult<User> GetUserById([FromRoute] Guid userId)
    {
        var user = _userService.GetUserById(userId);
        return user == null ? NotFound() : Ok(_userService.GetUserById(userId));
    }

    [HttpDelete("{userId}")]
    public ActionResult DeleteUser([FromRoute] Guid userId)
    {
        _userService.DeleteUser(userId);
        return Ok();
    }

    [HttpPost]
    public ActionResult<User> AddUser([FromBody] [Required] UserCreationDTO userCreationDTO)
    {
        if(!userCreationDTO.validate()) return BadRequest();

        var user = new User { name = userCreationDTO.Name, avatar = userCreationDTO.Avatar };

        _userService.AddUser(user);

        return Ok(user);
    }
}
