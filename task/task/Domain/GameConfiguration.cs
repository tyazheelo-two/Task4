using System.Text.Json.Serialization;

namespace task.Domain
{
    public class GameConfiguration
    {
        [JsonInclude]
        public List<Move> Moves { get; private set; } = new(); 

        public GameConfiguration()
        {}

        public void AddMove(Move move)
        {
            var existingMove = Moves.FirstOrDefault(m => m.Id == move.Id);
            if (existingMove == null)
            {
                Moves.Add(move);
            }
        }

        public int GetMoveIndex(Guid id)
        {
            return Moves.FindIndex(m => m.Id == id);
        }

        public Move? GetMove(Guid id)
        {
            return Moves.Find(m => m.Id == id);
        }
    }
}
