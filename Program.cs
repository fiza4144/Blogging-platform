using BlogPlatform;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

app.UseCors();
app.UseDefaultFiles();
app.UseStaticFiles();

var blogPosts = new List<BlogPost>
{
    new BlogPost
    {
        Id = 1,
        Title = "Welcome to My Blog!",
        Content = "This is my first blog post. I'm excited to share my thoughts and experiences with you all. Stay tuned for more interesting content!",
        Author = "Admin",
        CreatedAt = DateTime.Now.AddDays(-2)
    },
    new BlogPost
    {
        Id = 2,
        Title = "Getting Started with C# and ASP.NET Core",
        Content = "ASP.NET Core is a powerful framework for building web applications. In this post, I'll share some tips and tricks for beginners looking to get started with C# development.",
        Author = "Admin",
        CreatedAt = DateTime.Now.AddDays(-1)
    }
};

int nextId = 3;

app.MapGet("/api/posts", () =>
{
    return Results.Ok(blogPosts.OrderByDescending(p => p.CreatedAt).ToList());
});

app.MapGet("/api/posts/{id}", (int id) =>
{
    var post = blogPosts.FirstOrDefault(p => p.Id == id);
    return post != null ? Results.Ok(post) : Results.NotFound();
});

app.MapPost("/api/posts", (BlogPost newPost) =>
{
    if (string.IsNullOrWhiteSpace(newPost.Title) || newPost.Title.Length > 200)
    {
        return Results.BadRequest(new { error = "Title is required and must be less than 200 characters" });
    }

    if (string.IsNullOrWhiteSpace(newPost.Author) || newPost.Author.Length > 100)
    {
        return Results.BadRequest(new { error = "Author is required and must be less than 100 characters" });
    }

    if (string.IsNullOrWhiteSpace(newPost.Content) || newPost.Content.Length > 10000)
    {
        return Results.BadRequest(new { error = "Content is required and must be less than 10,000 characters" });
    }

    newPost.Id = nextId++;
    newPost.CreatedAt = DateTime.Now;
    blogPosts.Add(newPost);
    return Results.Created($"/api/posts/{newPost.Id}", newPost);
});

app.MapFallback(() => Results.Redirect("/index.html"));

app.Run("http://0.0.0.0:5000");
