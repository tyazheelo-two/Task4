using Microsoft.AspNetCore.Mvc;
using task.Domain;
using task.Services;

namespace task.Controller
{
    [ApiController]
    [Route("configuration")]
    public class ConfigurationController : ControllerBase
    {
        private readonly ConfigurationService _configurationService;
        public ConfigurationController(ConfigurationService configurationService)
        {
            _configurationService = configurationService;
        }

        [HttpGet("default")]
        public IActionResult GetDefaultConfiguration()
        {
            var conf = _configurationService.CreateDefaultConfiguration();
            return Ok(conf);
        }

        [HttpPost("validate")]
        public IActionResult ValidateConfiguration([FromBody] GameConfiguration conf)
        {
            if (ModelState.IsValid && _configurationService.Validate(conf))
            {
                return Ok(new { Valid = true });
            }
            return BadRequest("Incorrect configuration");
        }
    }
}
