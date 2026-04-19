import { useNavigate } from "react-router-dom";

export default function ProblemList({ problems }) {
  const navigate = useNavigate();

  return (
    <div className="bg-[#151922] rounded-xl shadow p-6">
      <h2 className="text-xl font-bold mb-4">Problems</h2>

      <div className="space-y-3">
        {problems.map((problem) => (
          <div
            key={problem.id}
            onClick={() => navigate(`/coding/${problem.id}`)}
            className="flex justify-between items-center p-4 rounded-lg cursor-pointer
             hover:bg-[#1b2130] transition"
          >
            <div>
              <p className="font-semibold text-white">{problem.title}</p>

              <div className="text-sm text-gray-400">
                {Array.isArray(problem.tags) && problem.tags.length > 0
                  ? problem.tags.join(" • ")
                  : "No tags"}
              </div>
            </div>

            <span
              className={`text-sm font-medium ${
                problem.difficulty === "Easy"
                  ? "text-green-400"
                  : problem.difficulty === "Medium"
                    ? "text-yellow-400"
                    : "text-red-400"
              }`}
            >
              {problem.difficulty}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
