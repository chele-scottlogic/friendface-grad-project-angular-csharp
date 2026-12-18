namespace GradTraining.FriendFaceAPI.Models;

public record PostCreationDTO(string Content = "", Guid UserId = default)
{
    public bool validate()
    {
        if(Content == null || Content.Trim() == "") return false;

        return true;
    }
}