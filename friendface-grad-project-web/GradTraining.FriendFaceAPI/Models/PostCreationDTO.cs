namespace GradTraining.FriendFaceAPI.Models;

public class PostCreationDTO
{
    public string Content { get; set; } = string.Empty;
    public Guid UserId { get; set; }

    public bool validate()
    {
        if(Content == null || Content.Trim() == "") return false;
        
        return true;
    }
}