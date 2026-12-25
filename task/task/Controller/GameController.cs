using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using System.Security.Cryptography;
using task.Domain;
using task.Requests;
using task.Services;

namespace task.Controller
{
    [ApiController]
    [Route("game")]
    public class GameController : ControllerBase
    {
        private readonly ConfigurationService _configurationService;
        private readonly ComputerService _computerService;
        private readonly HmacService _hmacService;
        private readonly RoundStorageService _roundStorageService;
        private readonly GameRuleService _gameRuleService;

        public GameController(
            ConfigurationService configurationService, 
            ComputerService computerService, 
            HmacService hmacService, 
            RoundStorageService roundStorageService,
            GameRuleService gameRuleService)
        {
            _configurationService = configurationService;
            _computerService = computerService;
            _hmacService = hmacService;
            _roundStorageService = roundStorageService;
            _gameRuleService = gameRuleService;
        }

        [HttpPost("start")]
        public IActionResult GameStart([FromBody] GameConfiguration conf)
        {
            HttpContext.Session.SetString("Initialized", "true");
            var sessionId = HttpContext.Session.Id;
            if(ModelState.IsValid && _configurationService.Validate(conf))
            {
                var move = _computerService.MakeMove(conf);
                var secret = RandomNumberGenerator.GetBytes(32);
                var commitment = _hmacService.CreateCommitment(move, secret);
                var data = new RoundData(secret, commitment, move, conf);
                _roundStorageService.Save(sessionId, data);
                return Ok(new
                {
                    Commitment = commitment
                });
            }
            return BadRequest("Invalid game configuration: the number of moves should be odd and more than 3");
        }
        [HttpPost("play")]
        public IActionResult GamePlay([FromBody] Guid moveId)
        {
            var sessionId = HttpContext.Session.Id;
            var roundData = _roundStorageService.Get(sessionId);
            if(roundData != null)
            {
                var playerMove = _configurationService.GetMove(roundData.conf, moveId);
                if (playerMove == null)
                    return BadRequest("Invalid player move id");
                var result = _gameRuleService.DetermineOutcome(playerMove.Id, roundData.ComputerMove.Id, roundData.conf);
                bool verification = _hmacService.VerifyCommitment(roundData.ComputerMove, roundData.Secret, roundData.OriginalCommitment);
                if (verification)
                    return Ok(new { 
                        Outcome = result.Outcome,
                        ComputerMove = roundData.ComputerMove,
                        PlayerMove = playerMove,
                        Secret = roundData.Secret
                    });
                else
                    return BadRequest("Hmac problems");
            }
            return BadRequest("Can't find info with such session Id");
        }

        [HttpPost("verify")]
        public IActionResult GameVerification([FromBody] VerificationRequest request)
        {
            var calculatedHash = _hmacService.CreateCommitment(
                request.ComputerMove,
                request.Secret
            );

            return Ok(new
            {
                CalculatedHash = calculatedHash
            });
        }
    }
}
