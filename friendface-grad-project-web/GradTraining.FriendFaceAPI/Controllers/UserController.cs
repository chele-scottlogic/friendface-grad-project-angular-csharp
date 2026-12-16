using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Data;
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
}