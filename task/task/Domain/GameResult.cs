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
        public Guid PlayerMoveId { get; private set; }
        public Guid ComputerMoveId { get; private set; }

        public GameResult(GameOutcome outcome, Guid playerMoveId, Guid computerMoveId)
        {
            Outcome = outcome;
            PlayerMoveId = playerMoveId;
            ComputerMoveId = computerMoveId;
        }
    }
}
