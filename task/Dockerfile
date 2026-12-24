
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY task/*.csproj ./task/
RUN dotnet restore ./task/task.csproj

COPY . .
RUN dotnet publish ./task/task.csproj -c Release -o /app/publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app

COPY --from=build /app/publish .

EXPOSE 10000

ENTRYPOINT ["sh", "-c", "dotnet task.dll --urls http://0.0.0.0:${PORT:-10000}"]
