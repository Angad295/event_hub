export default function SelectedState({ gameName, events }) {
  if (!gameName || events.length === 0) return null;

  const totalEvents = events.length;
  const totalPlayers = events.reduce((sum, e) => sum + e.players, 0);
  const totalSlots = events.reduce((sum, e) => sum + Number(e.totalSlots), 0);
  const activeEvents = events.filter((e) => e.status === "Live").length;

  return (
    <div className="mt-6 bg-gray-100 p-6 rounded-xl grid grid-cols-2 md:grid-cols-4 gap-6">
      <div>
        <p className="text-gray-500">Game</p>
        <p className="font-semibold capitalize">{gameName}</p>
      </div>

      <div>
        <p className="text-gray-500">Total Events</p>
        <p className="font-semibold">{totalEvents}</p>
      </div>

      <div>
        <p className="text-gray-500">Participants</p>
        <p className="font-semibold">
          {totalPlayers} / {totalSlots}
        </p>
      </div>

      <div>
        <p className="text-gray-500">Active Events</p>
        <p className="font-semibold">{activeEvents}</p>
      </div>
    </div>
  );
}
