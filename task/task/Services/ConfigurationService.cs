using task.Domain;

namespace task.Services
{
    public class ConfigurationService
    {
        public GameConfiguration CreateDefaultConfiguration()
        {
            var conf = new GameConfiguration();
            conf.AddMove(new Move("Scissors"));
            conf.AddMove(new Move("Paper"));
            conf.AddMove(new Move("Rock"));
            return conf;
        }

        public bool Validate(GameConfiguration conf)
        {
            if (conf.Moves.Count % 2 == 1 && conf.Moves.Count >= 3)
            {
                var uniqueNames = conf.Moves
                .Select(move => move.Name.Trim())
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .Count();

                if (uniqueNames == conf.Moves.Count)
                    return true;
            }            
            return false;
        }

        public Move? GetMove(GameConfiguration conf, Guid MoveId)
        {
            return conf.GetMove(MoveId);
        }

    }
}
