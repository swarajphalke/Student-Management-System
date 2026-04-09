using AutoMapper;
using StudentManagement.Core.DTOs;
using StudentManagement.Core.Interfaces;
using StudentManagement.Core.Models;

namespace StudentManagement.Infrastructure.Services;

public class StudentService : IStudentService
{
    private readonly IUnitOfWork _uow;
    private readonly IMapper _mapper;

    public StudentService(IUnitOfWork uow, IMapper mapper)
    {
        _uow = uow;
        _mapper = mapper;
    }

    public async Task<PagedResult<StudentResponseDto>> GetAllAsync(
        int page, int pageSize, string? search, string? course)
    {
        var (students, total) = await _uow.Students.GetAllAsync(page, pageSize, search, course);

        return new PagedResult<StudentResponseDto>
        {
            Items = _mapper.Map<List<StudentResponseDto>>(students),
            TotalCount = total,
            Page = page,
            PageSize = pageSize
        };
    }

    public async Task<StudentResponseDto?> GetByIdAsync(int id)
    {
        var student = await _uow.Students.GetByIdAsync(id);
        return student is null ? null : _mapper.Map<StudentResponseDto>(student);
    }

    public async Task<StudentResponseDto> CreateAsync(StudentRequestDto dto)
    {
        var existing = await _uow.Students.GetByEmailAsync(dto.Email);
        if (existing is not null)
            throw new InvalidOperationException($"Email '{dto.Email}' is already registered.");

        var student = _mapper.Map<Student>(dto);
        await _uow.Students.AddAsync(student);
        await _uow.SaveChangesAsync();

        return _mapper.Map<StudentResponseDto>(student);
    }

    public async Task<StudentResponseDto?> UpdateAsync(int id, StudentRequestDto dto)
    {
        var student = await _uow.Students.GetByIdAsync(id);
        if (student is null) return null;

        var existing = await _uow.Students.GetByEmailAsync(dto.Email);
        if (existing is not null && existing.Id != id)
            throw new InvalidOperationException($"Email '{dto.Email}' is already in use.");

        _mapper.Map(dto, student);
        _uow.Students.Update(student);
        await _uow.SaveChangesAsync();

        return _mapper.Map<StudentResponseDto>(student);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var student = await _uow.Students.GetByIdAsync(id);
        if (student is null) return false;

        _uow.Students.Delete(student);
        await _uow.SaveChangesAsync();
        return true;
    }
}