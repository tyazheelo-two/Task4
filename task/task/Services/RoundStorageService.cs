using System.Collections.Concurrent;
using task.Domain;

namespace task.Services
{
    public class RoundStorageService
    {
        private readonly ConcurrentDictionary<string, RoundData?> rounds = new();
        public RoundData? Get(string sessionId)
        {
            rounds.TryGetValue(sessionId, out var roundData);
            return roundData;
        }
        public void Save(string sessionId, RoundData data)
        {
            rounds[sessionId] = data;
        }
        public void Remove(string sessionId)
        {
            rounds[sessionId] = null;
        }
    }
}
