using Microsoft.EntityFrameworkCore;
using StudentManagement.Core.Interfaces;
using StudentManagement.Core.Models;
using StudentManagement.Infrastructure.Data;

namespace StudentManagement.Infrastructure.Repositories;

public class StudentRepository : IStudentRepository
{
    private readonly AppDbContext _context;

    public StudentRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<(List<Student> Students, int Total)> GetAllAsync(
        int page, int pageSize, string? search, string? course)
    {
        var query = _context.Students.AsQueryable();

        if (!string.IsNullOrWhiteSpace(search))
            query = query.Where(s =>
                s.Name.Contains(search) || s.Email.Contains(search));

        if (!string.IsNullOrWhiteSpace(course))
            query = query.Where(s => s.Course == course);

        var total = await query.CountAsync();

        var students = await query
           .OrderByDescending(s => s.CreatedDate)
           .Skip((page - 1) * pageSize)
           .Take(pageSize)
           .ToListAsync();

        return (students, total);
    }

    public async Task<Student?> GetByIdAsync(int id) =>
        await _context.Students.FindAsync(id);

    public async Task<Student?> GetByEmailAsync(string email) =>
        await _context.Students.FirstOrDefaultAsync(s => s.Email == email);

    public async Task AddAsync(Student student) =>
        await _context.Students.AddAsync(student);

    public void Update(Student student) =>
        _context.Students.Update(student);

    public void Delete(Student student) =>
        _context.Students.Remove(student);
}