export default function SummaryStats({ games, setShowCreateModal }) {
  const totalScore = games.reduce((sum, g) => sum + g.score, 0);
  const totalPlayers = games.reduce((sum, g) => sum + g.players, 0);
  const activeGames = games.filter((g) => g.status === "Live").length;

  return (
    <div className="p-6 bg-gray-100 rounded-xl mb-8">
      <div className="grid grid-cols-3 gap-6 text-center">
        <div>
          <p className="text-gray-500">Total Score</p>
          <p className="text-2xl font-bold">0</p>
        </div>

        <div>
          <p className="text-gray-500">Participants</p>
          <p className="text-2xl font-bold">0</p>
        </div>

        <div>
          <p className="text-gray-500">Active Games</p>
          <p className="text-2xl font-bold">0</p>
        </div>
      </div>

      <div className="mt-6 p-6 bg-white rounded-xl shadow">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Game Details</h2>

          <button
            className="bg-black text-white px-5 py-2 rounded-lg"
            onClick={() => setShowCreateModal(true)}
          >
            + Create Event
          </button>
        </div>
      </div>
    </div>
  );
}
