using task.Domain;

namespace task.Services
{
    public class ComputerService
    {
        public Move MakeMove (GameConfiguration conf)
        {
            var index = Random.Shared.Next(conf.Moves.Count);
            return conf.Moves[index];
        }
    }
}
