using System.ComponentModel.DataAnnotations;
using GradTraining.FriendFaceAPI.Data;
using GradTraining.FriendFaceAPI.Models;
using Microsoft.AspNetCore.Mvc;

namespace GradTraining.FriendFaceAPI.Controllers;

[ApiController]
[Route("[controller]")]
public class UserController(FriendFaceContext friendFaceContext) : ControllerBase
{
    private readonly FriendFaceContext _friendFaceContext = friendFaceContext;

    [HttpGet]
    public ActionResult<IEnumerable<User>> GetUsers()
    {
        return Ok(_friendFaceContext.Users.ToList());
    }

    [HttpPost]
    public ActionResult<User> AddUser([FromBody] [Required] UserCreationDTO userCreationDTO)
    {
        var user = new User { Name = userCreationDTO.Name, Avatar = userCreationDTO.Avatar };

        _friendFaceContext.Users.Add(user);
        _friendFaceContext.SaveChanges();

        return Ok(user);
    }
}
