using GradTraining.FriendFaceAPI.Data;
using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Repositories;

public class PostRepository : IPostRepository
{
    private readonly FriendFaceContext _context;

    public PostRepository(FriendFaceContext context)
    {
        _context = context;
    }

    public IEnumerable<Post> GetPosts() => _context.Posts.ToList();
    public IEnumerable<Post> GetPostsByUser(Guid userId) => _context.Posts.Where(post => post.posted_by == userId);
    public Post? GetById(Guid postId) => _context.Posts.Find(postId);

    public void AddPost(Post post)
    {
        _context.Posts.Add(post);
        _context.SaveChanges();
    }

    public void DeletePost(Guid postId)
    {
        Post? post = _context.Posts.Find(postId);

        if(post != null)
        {
            _context.Posts.Remove(post);
            _context.SaveChanges();
        }
    }

    public void EditPost(Guid postId, string content)
    {
        Post? post = _context.Posts.Find(postId);

        if(post != null)
        {
            post.content = content;
            _context.SaveChanges();
        }
    }
}