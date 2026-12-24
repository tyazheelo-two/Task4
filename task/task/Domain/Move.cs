using System.Text.Json.Serialization;

namespace task.Domain
{
    public class Move
    {
        public Guid Id { get; private set; }
        public string Name { get; private set; }
        public Move(string name) : this(name, Guid.NewGuid())
        { }
        [JsonConstructor]
        public Move(string name, Guid id)
        {
            Id = id;
            Name = name;
        }
        public void Rename(string newName)
        {
            if(!string.IsNullOrWhiteSpace(newName))
            {
                Name = newName;
            }
        }
    }
}
