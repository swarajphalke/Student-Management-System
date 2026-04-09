using StudentManagement.Core.DTOs;

namespace StudentManagement.Core.Interfaces;

public interface IAuthService
{
    Task<LoginResponseDto?> LoginAsync(LoginRequestDto dto);
}