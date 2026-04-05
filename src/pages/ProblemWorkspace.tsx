import React, { useState } from "react";
import {
  Code,
  Play,
  Save,
  BookOpen,
  Lightbulb,
  Terminal,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { Button } from "../components/ui/button";

interface TestCase {
  status: "pass" | "fail";
  input: string;
  output: string;
  expected: string;
  description: string;
}

const ProblemWorkspace = () => {
  const [code, setCode] = useState(`// Welcome to the Problem Workspace
// Problem: Two Sum
// Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

function twoSum(nums, target) {
  // Write your solution here
  const map = new Map();
  
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    
    map.set(nums[i], i);
  }
  
  return [];
}

// Test cases
console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
console.log(twoSum([3, 2, 4], 6)); // [1, 2]`);

  const [activeTab, setActiveTab] = useState<"problem" | "test">("problem");
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState<TestCase[]>([]);

  const problemStatement = `**Two Sum**

Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

**Example 1:**
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].

**Example 2:**
Input: nums = [3,2,4], target = 6
Output: [1,2]

**Constraints:**
- 2 <= nums.length <= 10^4
- -10^9 <= nums[i] <= 10^9
- -10^9 <= target <= 10^9
- Only one valid answer exists.`;

  const testCases: TestCase[] = [
    {
      status: "pass",
      input: "[2,7,11,15], 9",
      expected: "[0,1]",
      output: "[0,1]",
      description: "Basic test case",
    },
    {
      status: "pass",
      input: "[3,2,4], 6",
      expected: "[1,2]",
      output: "[1,2]",
      description: "Another basic case",
    },
    {
      status: "pass",
      input: "[3,3], 6",
      expected: "[0,1]",
      output: "[0,1]",
      description: "Duplicate elements",
    },
  ];

  const runCode = () => {
    setIsRunning(true);
    setTimeout(() => {
      const results: TestCase[] = [
        {
          status: "pass",
          input: "[2,7,11,15], 9",
          output: "[0,1]",
          expected: "[0,1]",
          description: "Basic test case",
        },
        {
          status: "pass",
          input: "[3,2,4], 6",
          output: "[1,2]",
          expected: "[1,2]",
          description: "Another basic case",
        },
        {
          status: "fail",
          input: "[3,3], 6",
          output: "[]",
          expected: "[0,1]",
          description: "Duplicate elements",
        },
      ];
      setTestResults(results);
      setIsRunning(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Problem Workspace</h1>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <BookOpen className="w-4 h-4 mr-2" />
              Hints
            </Button>
            <Button variant="outline" size="sm">
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Problem Statement */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-lg p-4 h-fit">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Problem Statement</h2>
                <span className="px-2 py-1 bg-green-600 text-xs rounded">
                  Easy
                </span>
              </div>

              <div className="prose prose-invert max-w-none">
                <div
                  dangerouslySetInnerHTML={{
                    __html: problemStatement
                      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                      .replace(/\n/g, "<br/>"),
                  }}
                />
              </div>

              <div className="mt-4 pt-4 border-t border-gray-700">
                <h3 className="font-semibold mb-2">Test Cases</h3>
                <div className="space-y-2">
                  {testCases.map((test, index) => (
                    <div
                      key={index}
                      className="bg-gray-900 p-3 rounded text-sm"
                    >
                      <div className="text-gray-400 mb-1">
                        {test.description}
                      </div>
                      <div className="font-mono">
                        <div>Input: {test.input}</div>
                        <div>Expected: {test.expected}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Code Editor */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-lg overflow-hidden">
              {/* Editor Tabs */}
              <div className="flex items-center bg-gray-900 border-b border-gray-700">
                <button
                  onClick={() => setActiveTab("problem")}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    activeTab === "problem"
                      ? "bg-gray-800 text-white border-b-2 border-blue-500"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Code className="w-4 h-4 inline mr-2" />
                  Solution.js
                </button>
                <button
                  onClick={() => setActiveTab("test")}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    activeTab === "test"
                      ? "bg-gray-800 text-white border-b-2 border-blue-500"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Terminal className="w-4 h-4 inline mr-2" />
                  Test Results
                </button>
              </div>

              {/* Code Editor Area */}
              {activeTab === "problem" && (
                <div className="p-4">
                  <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm">
                    <textarea
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className="w-full h-96 bg-transparent text-green-400 outline-none resize-none font-mono"
                      spellCheck={false}
                    />
                  </div>

                  {/* Editor Actions */}
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center space-x-2">
                      <Button
                        onClick={runCode}
                        disabled={isRunning}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        {isRunning ? "Running..." : "Run Code"}
                      </Button>
                      <Button variant="outline">
                        <Lightbulb className="w-4 h-4 mr-2" />
                        Get Hint
                      </Button>
                    </div>

                    <div className="text-sm text-gray-400">
                      JavaScript • Line 25 • UTF-8
                    </div>
                  </div>
                </div>
              )}

              {/* Test Results */}
              {activeTab === "test" && (
                <div className="p-4">
                  {testResults.length === 0 ? (
                    <div className="text-center py-8 text-gray-400">
                      <Terminal className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>Run your code to see test results</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {testResults.map((result, index) => (
                        <div
                          key={index}
                          className={`p-4 rounded-lg border ${
                            result.status === "pass"
                              ? "bg-green-900/20 border-green-700"
                              : "bg-red-900/20 border-red-700"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center">
                              {result.status === "pass" ? (
                                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                              ) : (
                                <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
                              )}
                              <span className="font-medium">
                                Test Case {index + 1}
                              </span>
                            </div>
                            <span
                              className={`px-2 py-1 rounded text-xs ${
                                result.status === "pass"
                                  ? "bg-green-600 text-white"
                                  : "bg-red-600 text-white"
                              }`}
                            >
                              {result.status === "pass" ? "PASSED" : "FAILED"}
                            </span>
                          </div>

                          <div className="font-mono text-sm space-y-1">
                            <div>Input: {result.input}</div>
                            <div>Output: {result.output}</div>
                            <div>Expected: {result.expected}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="mt-4 bg-gray-800 rounded-lg p-4">
          <div className="grid grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-400">3</div>
              <div className="text-sm text-gray-400">Test Cases</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">2</div>
              <div className="text-sm text-gray-400">Passed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400">1</div>
              <div className="text-sm text-gray-400">Failed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-400">66.7%</div>
              <div className="text-sm text-gray-400">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemWorkspace;
