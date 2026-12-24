using CourseManagerApi.Models;
using Microsoft.EntityFrameworkCore;
namespace CourseManagerApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    public DbSet<Student> Students => Set<Student>();
    public DbSet<Course> Courses => Set<Course>();

    protected override void OnModelCreating(ModelBuilder b)
    {
        b.Entity<Student>().HasIndex(s => s.Email).IsUnique();
        b.Entity<Course>().HasData(
            new Course { Id = 1, Title = "Software Development", Credits = 30 },
            new Course { Id = 2, Title = "Networking", Credits = 20 });
    }
}