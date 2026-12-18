using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Repositories;

namespace GradTraining.FriendFaceAPI.Services;

public class PostService : IPostService
{
    private IPostRepository _postRepository;
    private IUserRepository _userRepository;

    public PostService(IPostRepository postRepository, IUserRepository userRepository)
    {
        _postRepository = postRepository;
        _userRepository = userRepository;
    }

    public IEnumerable<Post> GetAllPosts() => _postRepository.GetPosts();
    public IEnumerable<Post>? GetPostsByUser(Guid userId)
    {
        if (_userRepository.GetById(userId) == null) return null;
        return _postRepository.GetPostsByUser(userId);
    }

    public Post? GetPostById(Guid postId) => _postRepository.GetById(postId);

    public void AddPost(Post post) 
    {
        _postRepository.AddPost(post);
    }
    
    public void DeletePost(Guid postId)
    {
        _postRepository.DeletePost(postId);
    }
    
    public void EditPost(Guid postId, string content)
    {
        _postRepository.EditPost(postId, content);
    }
}