using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GradTraining.FriendFaceAPI.Models;

[Table("posts")]
public class Post
{
    [Key]
    [Column("post_id")]
    public Guid PostId { get; set; } = Guid.NewGuid();

    public string date { get; set; } = string.Empty;
    public string content { get; set; } = string.Empty;

    [Column("posted_by")]
    public Guid PostedBy { get; set; }
}