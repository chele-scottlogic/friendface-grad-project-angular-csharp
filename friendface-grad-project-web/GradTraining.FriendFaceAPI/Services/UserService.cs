using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Repositories;

namespace GradTraining.FriendFaceAPI.Services;

public class UserService : IUserService
{
    private IUserRepository _userRepository;

    public UserService(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    public IEnumerable<User> GetAllUsers() => _userRepository.GetUsers();

    public User? GetUserById(Guid userId) => _userRepository.GetById(userId);

    public void AddUser(User user) 
    {
        _userRepository.AddUser(user);
        _userRepository.Save();
    }
    
    public void DeleteUser(Guid userId)
    {
        _userRepository.DeleteUser(userId);
        _userRepository.Save();
    }
}