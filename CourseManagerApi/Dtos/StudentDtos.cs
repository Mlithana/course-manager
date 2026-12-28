using System.ComponentModel.DataAnnotations;
namespace CourseManagerApi.Dtos;

public record StudentDto(int Id, string FirstName, string LastName, string Email, int CourseId, string? CourseTitle);

public record StudentInput(
    [Required, MaxLength(50)] string FirstName,
    [Required, MaxLength(50)] string LastName,
    [Required, EmailAddress] string Email,
    int CourseId);