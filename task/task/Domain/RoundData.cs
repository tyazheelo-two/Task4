namespace task.Domain
{
    public class RoundData
    {
        public byte[] Secret { get; set; }
        public string OriginalCommitment { get; set; }
        public Move ComputerMove { get; set; }
        public GameConfiguration conf { get; set; }
        public RoundData(byte[] Secret, string OriginalCommitment, Move ComputerMove, GameConfiguration conf)
        {
            this.Secret = Secret;
            this.OriginalCommitment = OriginalCommitment;
            this.ComputerMove = ComputerMove;
            this.conf = conf;
        }
    }
}
