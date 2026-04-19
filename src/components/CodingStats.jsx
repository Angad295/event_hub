export default function CodingStats({ stats }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-[#151922] p-6 rounded-xl">
      <div>
        <p className="text-gray-400 text-sm">Solved</p>
        <p className="text-xl font-bold text-white">
          {stats.solved} / {stats.total}
        </p>
      </div>

      <div>
        <p className="text-gray-400 text-sm">XP</p>
        <p className="text-xl font-bold text-white">{stats.xp}</p>
      </div>

      <div>
        <p className="text-gray-400 text-sm">Rank</p>
        <p className="text-xl font-bold text-white">#{stats.rank}</p>
      </div>

      <div>
        <p className="text-gray-400 text-sm">Accuracy</p>
        <p className="text-xl font-bold text-white">
          {Math.round((stats.solved / stats.total) * 100)}%
        </p>
      </div>
    </div>
  );
}
