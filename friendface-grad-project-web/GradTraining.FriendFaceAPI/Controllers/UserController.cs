using System.ComponentModel.DataAnnotations;
using GradTraining.FriendFaceAPI.Data;
using GradTraining.FriendFaceAPI.Models;
using Microsoft.AspNetCore.Mvc;

namespace GradTraining.FriendFaceAPI.Controllers;

[ApiController]
[Route("[controller]")]
public class UsersController(FriendFaceContext friendFaceContext) : ControllerBase
{
    private readonly FriendFaceContext _friendFaceContext = friendFaceContext;

    [HttpGet]
    public ActionResult<IEnumerable<User>> GetUsers()
    {
        return Ok(_friendFaceContext.Users.ToList());
    }

    [HttpPost]
    public ActionResult<User> AddUser([FromQuery] [Required] string username)
    {
        var user = new User { Username = username };

        _friendFaceContext.Users.Add(user);
        _friendFaceContext.SaveChanges();

        return Ok(user);
    }
}
