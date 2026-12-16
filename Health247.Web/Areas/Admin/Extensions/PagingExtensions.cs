namespace Health247.Web.Areas.Admin.Extensions;

public static class PagingExtensions
{
    public static IQueryable<T> Page<T>(this IQueryable<T> q, int page, int size) =>
        q.Skip((Math.Max(page, 1) - 1) * size).Take(size);
}
