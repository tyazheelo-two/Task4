using System.Security.Cryptography;
using System.Text;
using task.Domain;

namespace task.Services
{
    public class HmacService
    {
        public string CreateCommitment(Move computerMove, byte[] secret)
        {
            using var hmac = new HMACSHA256(secret);
            byte[] data = Encoding.UTF8.GetBytes(computerMove.Name + "-" + computerMove.Id.ToString("N"));
            byte[] hash = hmac.ComputeHash(data);
            return Convert.ToHexString(hash);
        }

        public bool VerifyCommitment(
            Move computerMove,
            byte[] secret,
            string originalCommitment
            )
        {
            string calculatedCommitment = CreateCommitment(computerMove, secret);
            return CryptographicOperations.FixedTimeEquals(
                Encoding.UTF8.GetBytes(calculatedCommitment), Encoding.UTF8.GetBytes(originalCommitment));
        }
    }
}
