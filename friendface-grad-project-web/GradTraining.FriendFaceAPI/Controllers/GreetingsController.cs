using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Services;
using Microsoft.AspNetCore.Mvc;

namespace GradTraining.FriendFaceAPI.Controllers;

[ApiController]
[Route("[controller]")]
public class GreetingsController : ControllerBase
{

    private readonly EmployeeOfTheMonthService _employeeService;

    public GreetingsController(EmployeeOfTheMonthService employeeService)
    {
        _employeeService = employeeService;
    }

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
        return _employeeService.ComputeEmployeeOfTheMonth();
    }

    [HttpPost("welcome")]
    public ActionResult<string> Welcome([FromBody] Employee employee)
    {
        return $"Welcome {employee.Name}!";
    }
}