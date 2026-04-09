using AutoMapper;
using StudentManagement.Core.DTOs;
using StudentManagement.Core.Models;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace StudentManagement.Infrastructure.Mappings;

public class StudentProfile : Profile
{
    public StudentProfile()
    {
        CreateMap<StudentRequestDto, Student>();

        CreateMap<Student, StudentResponseDto>();
    }
}