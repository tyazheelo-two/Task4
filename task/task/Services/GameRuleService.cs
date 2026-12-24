using task.Domain;

namespace task.Services
{
    public class GameRuleService
    {
        public GameResult DetermineOutcome(Guid playerMoveId, Guid computerMoveId, GameConfiguration conf)
        {
            var playerIndex = conf.Moves.FindIndex(m => m.Id == playerMoveId);
            var computerIndex = conf.Moves.FindIndex(m => m.Id == computerMoveId);
            var winnerInterval = (conf.Moves.Count - 1) / 2;
            GameResult res;
            var diff = (computerIndex - playerIndex + conf.Moves.Count) % conf.Moves.Count;
            if (diff > winnerInterval)
                res = new GameResult(GameOutcome.Lose, playerMoveId, computerMoveId);
            else if (diff == 0)
                res = new GameResult(GameOutcome.Draw, playerMoveId, computerMoveId);
            else
                res = new GameResult(GameOutcome.Win, playerMoveId, computerMoveId);
            return res;
        }
    }
}
