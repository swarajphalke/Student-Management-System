namespace StudentManagement.Core.Interfaces;

// Unit of Work = one save operation for multiple repos
public interface IUnitOfWork : IDisposable
{
    IStudentRepository Students { get; }
    Task<int> SaveChangesAsync();
}