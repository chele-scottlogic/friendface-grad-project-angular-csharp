namespace GradTraining.FriendFaceAPI.Models;

public record UserCreationDTO(string Name = "", string Avatar = "")
{
    public bool Validate()
    {
        if(Name == null || Avatar == null) return false;
        if(Name.Trim() == "" || Avatar.Trim() == "") return false;

        return true;
    }
}