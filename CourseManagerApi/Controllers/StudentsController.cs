using CourseManagerApi.Data;
using CourseManagerApi.Dtos;
using CourseManagerApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
namespace CourseManagerApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StudentsController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<StudentDto>>> GetAll() =>
        await db.Students.AsNoTracking()
            .Select(s => new StudentDto(s.Id, s.FirstName, s.LastName, s.Email, s.CourseId, s.Course!.Title))
            .ToListAsync();

    [HttpGet("{id}")]
    public async Task<ActionResult<StudentDto>> Get(int id)
    {
        var s = await db.Students.Include(x => x.Course).FirstOrDefaultAsync(x => x.Id == id);
        return s is null ? NotFound()
            : new StudentDto(s.Id, s.FirstName, s.LastName, s.Email, s.CourseId, s.Course?.Title);
    }

    [HttpPost]
    public async Task<ActionResult<StudentDto>> Create(StudentInput input)
    {
        var course = await db.Courses.FindAsync(input.CourseId);
        if (course is null) return BadRequest("Unknown course.");

        var s = new Student
        {
            FirstName = input.FirstName,
            LastName = input.LastName,
            Email = input.Email,
            CourseId = input.CourseId
        };
        db.Students.Add(s);
        await db.SaveChangesAsync();

        return CreatedAtAction(nameof(Get), new { id = s.Id },
            new StudentDto(s.Id, s.FirstName, s.LastName, s.Email, s.CourseId, course.Title));
    }
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, StudentInput input)
    {
        var s = await db.Students.FindAsync(id);
        if (s is null) return NotFound();

        if (!await db.Courses.AnyAsync(c => c.Id == input.CourseId))
            return BadRequest("Unknown course.");

        s.FirstName = input.FirstName;
        s.LastName = input.LastName;
        s.Email = input.Email;
        s.CourseId = input.CourseId;
        await db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var s = await db.Students.FindAsync(id);
        if (s is null) return NotFound();

        db.Students.Remove(s);
        await db.SaveChangesAsync();
        return NoContent();
    }
}