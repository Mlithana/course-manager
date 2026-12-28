using System.ComponentModel.DataAnnotations;
namespace CourseManagerApi.Dtos;

public record CourseDto(int Id, string Title, int Credits, int StudentCount);

public record CourseInput(
    [Required, MaxLength(100)] string Title,
    [Range(1, 60)] int Credits);