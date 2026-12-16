using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Services
{
    public class EmployeeOfTheMonthService
    {

        private readonly bool _formatNamesInUpperCase;

        public EmployeeOfTheMonthService(bool formatNamesInUpperCase)
        {
            _formatNamesInUpperCase = formatNamesInUpperCase;
        }

        public Employee ComputeEmployeeOfTheMonth()
        {
            var username = Environment.UserName;
            var formattedName = _formatNamesInUpperCase ? username.ToUpper() : username;

            return new Employee(formattedName);
        }
    }
}