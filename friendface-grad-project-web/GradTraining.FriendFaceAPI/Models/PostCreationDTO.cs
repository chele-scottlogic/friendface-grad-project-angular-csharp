namespace GradTraining.FriendFaceAPI.Models;

public record PostCreationDTO(string Content = "")
{
    public Guid UserId { get; set; }

    public bool validate()
    {
        if(Content == null || Content.Trim() == "") return false;

        return true;
    }
}