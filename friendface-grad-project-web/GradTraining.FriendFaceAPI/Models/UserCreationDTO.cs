namespace GradTraining.FriendFaceAPI.Models;

public class UserCreationDTO
{
    public string Name { get; set; } = string.Empty;
    public string Avatar { get; set; } = string.Empty;

    public bool validate()
    {
        if(Name == null || Avatar == null) return false;
        if(Name.Trim() == "" || Avatar.Trim() == "") return false;

        return true;
    }
}