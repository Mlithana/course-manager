using CourseManagerApi.Data;
using CourseManagerApi.Dtos;
using CourseManagerApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
namespace CourseManagerApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CoursesController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<CourseDto>>> GetAll() =>
        await db.Courses.AsNoTracking()
            .Select(c => new CourseDto(c.Id, c.Title, c.Credits, c.Students.Count))
            .ToListAsync();

    [HttpGet("{id}")]
    public async Task<ActionResult<CourseDto>> Get(int id)
    {
        var c = await db.Courses.AsNoTracking()
            .Where(x => x.Id == id)
            .Select(x => new CourseDto(x.Id, x.Title, x.Credits, x.Students.Count))
            .FirstOrDefaultAsync();
        return c is null ? NotFound() : c;
    }

    [HttpPost]
    public async Task<ActionResult<CourseDto>> Create(CourseInput input)
    {
        var c = new Course { Title = input.Title, Credits = input.Credits };
        db.Courses.Add(c);
        await db.SaveChangesAsync();
        return CreatedAtAction(nameof(Get), new { id = c.Id },
            new CourseDto(c.Id, c.Title, c.Credits, 0));
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, CourseInput input)
    {
        var c = await db.Courses.FindAsync(id);
        if (c is null) return NotFound();
        c.Title = input.Title;
        c.Credits = input.Credits;
        await db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var c = await db.Courses.FindAsync(id);
        if (c is null) return NotFound();
        if (await db.Students.AnyAsync(s => s.CourseId == id))
            return Conflict("Cannot delete a course that still has students.");
        db.Courses.Remove(c);
        await db.SaveChangesAsync();
        return NoContent();
    }
}