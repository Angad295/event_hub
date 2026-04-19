import { useParams } from "react-router-dom";
import { problems } from "../data/problems";
import Editor from "@monaco-editor/react";
import { useState } from "react";
export default function SolveProblem() {
  const mockTestCase = {
    input: "nums = [2,7,11,15], target = 9",
    expectedOutput: "[0,1]",
  };

  const [output, setOutput] = useState("");
  const [status, setStatus] = useState(null); // "success" | "error"

  const starterCode = {
    python: `def solve():
    pass

if __name__ == "__main__":
    solve()
`,

    cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    // your code here
    return 0;
}
`,

    c: `#include <stdio.h>

int main() {
    // your code here
    return 0;
}
`,

    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        // your code here
    }
}
`,
  };

  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState(starterCode["python"]);

  const { id } = useParams();

  const problem = problems.find((p) => p.id === Number(id));

  const handleRun = () => {
    // Fake execution delay
    setStatus(null);
    setOutput("Running...");

    setTimeout(() => {
      // Mock logic: always return expected output
      setOutput(mockTestCase.expectedOutput);
      setStatus("success");
    }, 800);
  };

  if (!problem) {
    return <div className="p-6">Problem not found</div>;
  }

  return (
    <div className="h-screen grid grid-cols-1 md:grid-cols-2">
      {/* LEFT — Problem description */}
      <div className="p-6 overflow-y-auto border-r">
        <h1 className="text-2xl font-bold mb-2">{problem.title}</h1>

        <p className="text-gray-400 mb-4">Difficulty: {problem.difficulty}</p>

        <p className="mb-4">{problem.description}</p>

        <h3 className="font-semibold mt-4">Examples</h3>
        {problem.examples.map((ex, i) => (
          <div key={i} className=" p-3 rounded my-2">
            <p>
              <strong>Input:</strong> {ex.input}
            </p>
            <p>
              <strong>Output:</strong> {ex.output}
            </p>
          </div>
        ))}
      </div>

      {/* RIGHT — Code editor placeholder */}
      <div className="p-6">
        <h2 className="font-semibold mb-2">Code Editor</h2>
        <div className="h-[75vh] rounded overflow-hidden border border-gray-800">
          <div className="mb-3 flex items-center gap-3">
            <select
              value={language}
              onChange={(e) => {
                const lang = e.target.value;
                setLanguage(lang);
                setCode(starterCode[lang]);
              }}
              className="bg-[#151922] text-gray-200 px-3 py-1 rounded outline-none"
            >
              <option value="python">Python</option>
              <option value="cpp">C++</option>
              <option value="c">C</option>
              <option value="java">Java</option>
            </select>
          </div>
          <Editor
            height="100%"
            language={language}
            value={code}
            onChange={(value) => setCode(value)}
            theme="vs-dark"
            options={{
              fontSize: 14,
              minimap: { enabled: false },
              automaticLayout: true,
            }}
          />
        </div>

        <div className="mt-4 flex gap-4">
          <button
            onClick={handleRun}
            className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-500"
          >
            Run
          </button>
          <button className="px-4 py-2 bg-green-600 rounded hover:bg-green-500">
            Submit
          </button>
        </div>

        <div className="mt-4 bg-[#151922] rounded p-4 text-sm">
          <p className="text-gray-400 mb-2">Output</p>

          <pre className="whitespace-pre-wrap text-gray-200">
            {output || "No output yet"}
          </pre>

          {status === "success" && (
            <p className="mt-2 text-green-400 font-medium">
              ✔ Test case passed
            </p>
          )}

          {status === "error" && (
            <p className="mt-2 text-red-400 font-medium">✖ Wrong answer</p>
          )}
        </div>
      </div>
    </div>
  );
}
