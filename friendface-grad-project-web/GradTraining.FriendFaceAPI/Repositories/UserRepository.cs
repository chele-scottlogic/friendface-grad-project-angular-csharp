using GradTraining.FriendFaceAPI.Data;
using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Repositories;

public class UserRepository : IUserRepository
{
    private readonly FriendFaceContext _context;

    public UserRepository(FriendFaceContext context)
    {
        _context = context;
    }

    public IEnumerable<User> GetUsers() => _context.Users.ToList();
    
    public User? GetById(Guid userId) => _context.Users.Find(userId);

    public void AddUser(User user)
    {
        _context.Users.Add(user);
        _context.SaveChanges();
    }

    public void DeleteUser(Guid userId)
    {
        User? user = _context.Users.Find(userId);

        if(user != null)
        {
            _context.Users.Remove(user);
            _context.SaveChanges();
        }
    }
}