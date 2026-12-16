using GradTraining.FriendFaceAPI.Models;
using Microsoft.AspNetCore.Mvc;

namespace GradTraining.FriendFaceAPI.Controllers;

[ApiController]
[Route("[controller]")]
public class GreetingsController : ControllerBase
{
    [HttpGet]
    public ActionResult<string> GetGreeting() => "Sup";

    [HttpGet("{locale}")]
    public ActionResult<string> LocalisedGreeting(string locale)
    {
        return locale == "fr" ? "Bonjour" : "Hello";
    }

    [HttpGet("employee")]
    public ActionResult<Employee> EmployeeOfTheMonth()
    {
        var username = Environment.UserName;

        return new Employee(username);
    }

    [HttpPost("welcome")]
    public ActionResult<string> Welcome([FromBody] Employee employee)
    {
        return $"Welcome {employee.Name}!";
    }
}