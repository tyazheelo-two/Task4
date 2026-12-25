using task.Domain;

namespace task.Services
{
    public class GameRuleService
    {
        public GameResult DetermineOutcome(Guid playerMoveId, Guid computerMoveId, GameConfiguration conf)
        {
            var playerIndex = conf.GetMoveIndex(playerMoveId);
            var computerIndex = conf.GetMoveIndex(computerMoveId);
            if (playerIndex == -1)
                throw new ArgumentException("Player's move isn't in configuration");
            if (computerIndex == -1)
                throw new ArgumentException("Computer's move isn't in configuration");

            var winnerInterval = (conf.Moves.Count - 1) / 2;
            GameResult res;
            var diff = (computerIndex - playerIndex + conf.Moves.Count) % conf.Moves.Count;
            if (diff > winnerInterval)
                res = new GameResult(GameOutcome.Lose);
            else if (diff == 0)
                res = new GameResult(GameOutcome.Draw);
            else
                res = new GameResult(GameOutcome.Win);
            return res;
        }
    }
}
