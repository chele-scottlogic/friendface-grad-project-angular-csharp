using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Services
{
    public class EmployeeOfTheMonthService
    {
        public Employee ComputeEmployeeOfTheMonth()
        {
            var username = Environment.UserName;

            return new Employee(username);
        }
    }
}