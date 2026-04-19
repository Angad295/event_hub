import CodingStats from "../components/CodingStats";
import ProblemList from "../components/ProblemList";
import { problems } from "../data/problems";

export default function Coding() {
  return (
    <div className="p-6 text-white space-y-6">
      <h1 className="text-3xl font-bold">Coding Dashboard</h1>
      <CodingStats stats={{ solved: 12, total: 150, xp: 420, rank: 1289 }} />
      <ProblemList problems={problems} />
    </div>
  );
}
