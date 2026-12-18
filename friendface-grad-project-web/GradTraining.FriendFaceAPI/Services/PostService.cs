using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Repositories;

namespace GradTraining.FriendFaceAPI.Services;

public class PostService : IPostService
{
    private IPostRepository _postRepository;

    public PostService(IPostRepository postRepository)
    {
        _postRepository = postRepository;
    }

    public IEnumerable<Post> GetAllPosts() => _postRepository.GetPosts();
    public IEnumerable<Post> GetPostsByUser(Guid userId) => _postRepository.GetPostsByUser(userId);

    public Post? GetPostById(Guid postId) => _postRepository.GetById(postId);

    public void AddPost(Post post) 
    {
        _postRepository.AddPost(post);
        _postRepository.Save();
    }
    
    public void DeletePost(Guid postId)
    {
        _postRepository.DeletePost(postId);
        _postRepository.Save();
    }
    
    public void EditPost(Guid postId, string content)
    {
        _postRepository.EditPost(postId, content);
        _postRepository.Save();
    }
}