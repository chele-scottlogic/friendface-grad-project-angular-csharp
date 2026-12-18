using System.ComponentModel.DataAnnotations;
using GradTraining.FriendFaceAPI.Models;
using GradTraining.FriendFaceAPI.Services;
using Microsoft.AspNetCore.Mvc;

namespace GradTraining.FriendFaceAPI.Controllers;

[ApiController]
[Route("[controller]")]
public class PostController : Controller
{
    private readonly IPostService _postService;

    public PostController(IPostService postService)
    {
        _postService = postService;
    }

    [HttpGet]
    public ActionResult<IEnumerable<Post>> GetPosts()
    {
        return Ok(_postService.GetAllPosts());
    }

    [HttpGet("user/{userId}")]
    public ActionResult<IEnumerable<Post>> GetPostsByUser([FromRoute] Guid userId)
    {
        var posts = _postService.GetPostsByUser(userId);
        return posts == null ? NotFound() : Ok(posts);
    }


    [HttpGet("{postId}")]
    public ActionResult<Post> GetPostById([FromRoute] Guid postId)
    {
        var post = _postService.GetPostById(postId);
        return post == null ? NotFound() : Ok(post);
    }

    [HttpDelete("{postId}")]
    public ActionResult DeletePost([FromRoute] Guid postId)
    {
        _postService.DeletePost(postId);
        return Ok();
    }

    [HttpPatch("{postId}")]
    public ActionResult DeletePost(Guid postId, [FromBody] string content)
    {
        _postService.EditPost(postId, content);
        return Ok();
    }

    [HttpPost]
    public ActionResult<Post> AddPost([FromBody] [Required] PostCreationDTO postCreationDTO)
    {
        if(!postCreationDTO.validate()) return BadRequest();

        var post = new Post { content = postCreationDTO.Content, date = DateTime.Now.ToShortDateString(), posted_by = postCreationDTO.UserId };

        _postService.AddPost(post);

        return Ok(post);
    }
}