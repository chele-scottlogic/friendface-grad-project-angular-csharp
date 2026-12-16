using GradTraining.FriendFaceAPI.Models;
using Microsoft.AspNetCore.Mvc;

namespace GradTraining.FriendFaceAPI.Controllers;

[ApiController]
[Route("[controller]")]
public class GreetingsController : ControllerBase
{
    [HttpGet]
    public ActionResult<string> GetGreeting()
    {
        return "Sup";
    }

    [HttpGet("{locale}")]
    public ActionResult<string> LocalisedGreeting(string locale)
    {
        if (locale == "fr")
        {
        return "Bonjour";
        }

        return "Hello";
    }

    [HttpGet("employee")]
    public ActionResult<Employee> EmployeeOfTheMonth()
    {
        var username = Environment.UserName;

        return new Employee(username);
    }
}