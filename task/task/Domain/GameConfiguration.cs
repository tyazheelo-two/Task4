using System.Text.Json.Serialization;

namespace task.Domain
{
    public class GameConfiguration
    {
        [JsonInclude]
        public List<Move> Moves { get; private set; } = new(); 
        public GameConfiguration()
        {
            
        }
        public void AddMove(Move move)
        {
            var existingMove = Moves.FirstOrDefault(m => m.Id == move.Id);
            if (existingMove == null)
            {
                Moves.Add(move);
            }
        }
        public void RemoveMove(Guid id)
        {
            var move = Moves.FirstOrDefault(m => m.Id == id);
            if (move != null && Moves.Count - 1 >= 3)
            {
                Moves.Remove(move);
            }
        }
        public void ReorderMoves(List<Move> orderedMoves)
        {
            foreach (var move in orderedMoves)
            {
                try
                {
                    _ = Moves.Single(m => m.Id == move.Id);
                }
                catch 
                { 
                    throw new ArgumentException("Incorrect list of moves: list should be a new ordered old one"); 
                }   
            }
            Moves = [.. orderedMoves];
        }
    }
}
