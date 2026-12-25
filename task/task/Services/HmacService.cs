using System.Security.Cryptography;
using System.Text;
using task.Domain;

namespace task.Services
{
    public class HmacService
    {
        public string CreateCommitment(Move move, byte[] secret)
        {
            using var hmac = new HMACSHA256(secret);
            byte[] data = Encoding.UTF8.GetBytes(move.Name + "-" + move.Id.ToString("N"));
            byte[] hash = hmac.ComputeHash(data);
            return Convert.ToHexString(hash);
        }

        public bool VerifyCommitment(
            Move move,
            byte[] secret,
            string originalCommitment
            )
        {
            string calculatedCommitment = CreateCommitment(move, secret);
            return CryptographicOperations.FixedTimeEquals(
                Encoding.UTF8.GetBytes(calculatedCommitment), Encoding.UTF8.GetBytes(originalCommitment));
        }
    }
}
