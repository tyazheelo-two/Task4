namespace task.Domain
{
    public enum GameOutcome
    {
        Win,
        Lose,
        Draw
    }
    public class GameResult
    {
        public GameOutcome Outcome { get; private set; }

        public GameResult(GameOutcome outcome)
        {
            Outcome = outcome;
        }
    }
}
