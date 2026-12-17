using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GradTraining.FriendFaceAPI.Models;

[Table("users")]
public class User
{
    [Key]
    public Guid Id { get; } = Guid.NewGuid();
    
    public string Name { get; set; } = string.Empty;
    public string Avatar { get; set; } = "#F5F5F5";
}