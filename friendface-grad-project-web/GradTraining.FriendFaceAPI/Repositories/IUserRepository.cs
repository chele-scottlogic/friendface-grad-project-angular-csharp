using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Repositories;

public interface IUserRepository
{
    IEnumerable<User> GetUsers();
    User? GetById(Guid userId);
    void AddUser(User user);
    void DeleteUser(Guid UserId);
    void Save();
}