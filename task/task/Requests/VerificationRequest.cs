using task.Domain;

namespace task.Requests
{
    public class VerificationRequest
    {
        public Move ComputerMove { get; set; }
        public byte[] Secret { get; set; }
    }
}
