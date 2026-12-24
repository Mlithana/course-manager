using System.ComponentModel.DataAnnotations;
namespace CourseManagerApi.Models;

public class Student
{
    public int Id { get; set; }
    [Required, MaxLength(50)] public string FirstName { get; set; } = "";
    [Required, MaxLength(50)] public string LastName { get; set; } = "";
    [Required, EmailAddress] public string Email { get; set; } = "";
    public int CourseId { get; set; }
    public Course? Course { get; set; }
}