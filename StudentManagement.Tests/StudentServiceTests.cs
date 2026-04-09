using AutoMapper;
using Moq;
using StudentManagement.Core.DTOs;
using StudentManagement.Core.Interfaces;
using StudentManagement.Core.Models;
using StudentManagement.Infrastructure.Mappings;
using StudentManagement.Infrastructure.Services;
using Xunit;

namespace StudentManagement.Tests;

public class StudentServiceTests
{
    private readonly Mock<IUnitOfWork> _uowMock = new();
    private readonly Mock<IStudentRepository> _repoMock = new();
    private readonly IMapper _mapper;
    private readonly StudentService _service;

    public StudentServiceTests()
    {
        var config = new MapperConfiguration(cfg =>
           cfg.AddProfile<StudentProfile>());
        _mapper = config.CreateMapper();

        _uowMock.Setup(u => u.Students).Returns(_repoMock.Object);

        _service = new StudentService(_uowMock.Object, _mapper);
    }

    [Fact]
    public async Task GetByIdAsync_ReturnsStudent_WhenExists()
    {
        var student = new Student
        {
            Id = 1,
            Name = "Alice",
            Email = "alice@test.com",
            Age = 20,
            Course = "Math"
        };

        _repoMock.Setup(r => r.GetByIdAsync(1)).ReturnsAsync(student);

        var result = await _service.GetByIdAsync(1);

        Assert.NotNull(result);
        Assert.Equal("Alice", result!.Name);
    }

    [Fact]
    public async Task GetByIdAsync_ReturnsNull_WhenNotFound()
    {
        _repoMock.Setup(r => r.GetByIdAsync(99)).ReturnsAsync((Student?)null);

        var result = await _service.GetByIdAsync(99);

        Assert.Null(result);
    }

    [Fact]
    public async Task CreateAsync_ShouldCreateStudent_WhenValid()
    {
        var dto = new StudentRequestDto
        {
            Name = "John",
            Email = "john@test.com",
            Age = 21,
            Course = "CS"
        };

        _repoMock.Setup(r => r.GetByEmailAsync(dto.Email))
                 .ReturnsAsync((Student?)null);

        _repoMock.Setup(r => r.AddAsync(It.IsAny<Student>()))
                 .Returns(Task.CompletedTask);

        _uowMock.Setup(u => u.SaveChangesAsync())
                .ReturnsAsync(1);

        var result = await _service.CreateAsync(dto);

        Assert.NotNull(result);
        Assert.Equal(dto.Email, result.Email);

        _repoMock.Verify(r => r.AddAsync(It.IsAny<Student>()), Times.Once);
        _uowMock.Verify(u => u.SaveChangesAsync(), Times.Once);
    }

    [Fact]
    public async Task CreateAsync_ThrowsException_WhenEmailDuplicate()
    {
        var existing = new Student { Id = 1, Email = "alice@test.com" };

        _repoMock.Setup(r => r.GetByEmailAsync("alice@test.com"))
                 .ReturnsAsync(existing);

        var dto = new StudentRequestDto
        {
            Email = "alice@test.com",
            Name = "Bob",
            Age = 22,
            Course = "Science"
        };

        await Assert.ThrowsAsync<InvalidOperationException>(() => _service.CreateAsync(dto));
    }

    [Fact]
    public async Task DeleteAsync_ReturnsFalse_WhenNotFound()
    {
        _repoMock.Setup(r => r.GetByIdAsync(99)).ReturnsAsync((Student?)null);

        var result = await _service.DeleteAsync(99);

        Assert.False(result);
    }
}