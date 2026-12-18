using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Services;

public interface IPostService
{
    IEnumerable<Post> GetAllPosts();
    IEnumerable<Post>? GetPostsByUser(Guid userId);
    Post? GetPostById(Guid userId);
    void AddPost(Post post);
    void DeletePost(Guid postId);
    void EditPost(Guid postId, string content);
}