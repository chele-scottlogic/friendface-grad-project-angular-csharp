using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GradTraining.FriendFaceAPI.Models;

[Table("posts")]
public class Post
{
    [Key]
    public Guid post_id { get; set; } = Guid.NewGuid();
    
    public string date { get; set; } = string.Empty;
    public string content { get; set; } = string.Empty;
    public Guid posted_by { get; set; }
}