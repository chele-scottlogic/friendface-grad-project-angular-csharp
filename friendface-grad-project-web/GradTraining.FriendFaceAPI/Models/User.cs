using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GradTraining.FriendFaceAPI.Models;

[Table("users")]
public class User
{
    [Key]
    public Guid user_id { get; set; } = Guid.NewGuid();
    
    public string name { get; set; } = string.Empty;
    public string avatar { get; set; } = "#F5F5F5";
}