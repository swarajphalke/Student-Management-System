using StudentManagement.Core.DTOs;

namespace StudentManagement.Core.Interfaces;

public interface IStudentService
{
    Task<PagedResult<StudentResponseDto>> GetAllAsync(
        int page, int pageSize, string? search, string? course);
    Task<StudentResponseDto?> GetByIdAsync(int id);
    Task<StudentResponseDto> CreateAsync(StudentRequestDto dto);
    Task<StudentResponseDto?> UpdateAsync(int id, StudentRequestDto dto);
    Task<bool> DeleteAsync(int id);
}