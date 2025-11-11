namespace BlogPlatform;

public class BlogPost
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public string Author { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public string Excerpt => Content.Length > 150 ? Content.Substring(0, 150) + "..." : Content;
}
