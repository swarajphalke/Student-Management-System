using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StudentManagement.Core.DTOs;
using StudentManagement.Core.Interfaces;

namespace StudentManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class StudentsController : ControllerBase
{
    private readonly IStudentService _studentService;

    public StudentsController(IStudentService studentService)
    {
        _studentService = studentService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll(
       [FromQuery] int page = 1,
       [FromQuery] int pageSize = 10,
       [FromQuery] string? search = null,
       [FromQuery] string? course = null)
    {
        var result = await _studentService.GetAllAsync(page, pageSize, search, course);
        return Ok(ApiResponse<PagedResult<StudentResponseDto>>.Ok(result));
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var student = await _studentService.GetByIdAsync(id);

        if (student is null)
            return NotFound(ApiResponse<string>.Fail($"Student with ID {id} not found."));

        return Ok(ApiResponse<StudentResponseDto>.Ok(student));
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] StudentRequestDto dto)
    {
        var student = await _studentService.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById),
            new { id = student.Id },
            ApiResponse<StudentResponseDto>.Ok(student, "Student created successfully."));
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] StudentRequestDto dto)
    {
        var student = await _studentService.UpdateAsync(id, dto);

        if (student is null)
            return NotFound(ApiResponse<string>.Fail($"Student with ID {id} not found."));

        return Ok(ApiResponse<StudentResponseDto>.Ok(student, "Student updated successfully."));
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _studentService.DeleteAsync(id);

        if (!deleted)
            return NotFound(ApiResponse<string>.Fail($"Student with ID {id} not found."));

        return Ok(ApiResponse<string>.Ok("Deleted", "Student deleted successfully."));
    }
}