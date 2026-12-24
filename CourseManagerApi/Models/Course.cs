using System.ComponentModel.DataAnnotations;
namespace CourseManagerApi.Models;

public class Course
{
    public int Id { get; set; }
    [Required, MaxLength(100)] public string Title { get; set; } = "";
    [Range(1, 60)] public int Credits { get; set; }
    public List<Student> Students { get; set; } = new();
}