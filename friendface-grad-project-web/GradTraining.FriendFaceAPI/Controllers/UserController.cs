using System.ComponentModel.DataAnnotations;
using GradTraining.FriendFaceAPI.Data;
using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Repositories;
using Microsoft.AspNetCore.Mvc;

namespace GradTraining.FriendFaceAPI.Controllers;

[ApiController]
[Route("[controller]")]
public class UserController : Controller
{
    private IUserRepository _userRepository;

    public UserController(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    [HttpGet]
    public ActionResult<IEnumerable<User>> GetUsers()
    {
        return Ok(_userRepository.GetUsers());
    }

    [HttpPost]
    public ActionResult<User> AddUser([FromBody] [Required] UserCreationDTO userCreationDTO)
    {
        var user = new User { name = userCreationDTO.Name, avatar = userCreationDTO.Avatar };

        _userRepository.AddUser(user);
        _userRepository.Save();

        return Ok(user);
    }
}
