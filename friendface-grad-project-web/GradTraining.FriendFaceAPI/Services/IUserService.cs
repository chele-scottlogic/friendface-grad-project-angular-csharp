using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Services;

public interface IUserService
{
    IEnumerable<User> GetAllUsers();
    User? GetUserById(Guid userId);
    void AddUser(User user);
    void DeleteUser(Guid userId);
}