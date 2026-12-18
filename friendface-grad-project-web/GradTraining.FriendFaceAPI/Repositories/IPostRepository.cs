using GradTraining.FriendFaceAPI.Models;

namespace GradTraining.FriendFaceAPI.Repositories;

public interface IPostRepository
{
    IEnumerable<Post> GetPosts();
    IEnumerable<Post> GetPostsByUser(Guid userId);
    Post? GetById(Guid postId);
    void AddPost(Post post);
    void DeletePost(Guid PostId);
    void EditPost(Guid postId, string content);
    void Save();
}