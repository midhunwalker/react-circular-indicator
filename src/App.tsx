import React from "react";
import "./App.css";
import CircularProgressIndicator from "./components/CircularProgressArc";
import TaskProgressCard from "./components/TaskProgressCard";
import PieProgress from "./components/PieProgress";
import TaskIcon1 from "./components/TaskIcon1";
import TaskIcon2 from "./components/TaskIcon2";
import TaskIcon3 from "./components/TaskIcon3";
import TaskIcon4 from "./components/Taskicon4";
import { useTaskProgress } from "./viewmodels/TaskViewModel";

const App: React.FC = () => {
  const { data, loading } = useTaskProgress();

  if (loading) return <p className="text-center">Loading...</p>;
  if (!data) return <p className="text-center">No data available</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-5">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-4xl w-full">
        <PieProgress/>
        <p className="text-base text-gray-700 pr-[660px] pt-[5px]">
          Today's Tasks Progress
        </p>
        <div className="flex flex-wrap justify-center gap-8">
          <div className="flex flex-col justify-center items-center">
            <CircularProgressIndicator percentage={data.ongoing} color="green" />
            <div className="flex justify-center items-center mt-1 pt-1">
              <TaskIcon1 />
              <p className="text-xs text-gray-500 ml-1">Ongoing</p>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center">
            <CircularProgressIndicator percentage={data.pending} color="yellow" />
            <div className="flex justify-center items-center mt-1 pt-1">
              <TaskIcon2 />
              <p className="text-xs text-gray-500 ml-1">Pending</p>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center">
            <CircularProgressIndicator percentage={data.onHold} color="blue" />
            <div className="flex justify-center items-center mt-1 pt-1">
              <TaskIcon3 />
              <p className="text-xs text-gray-500 ml-1">On Hold</p>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center">
            <CircularProgressIndicator percentage={data.overdue} color="red" />
            <div className="flex justify-center items-center mt-1 pt-1">
              <TaskIcon4 />
              <p className="text-xs text-gray-500 ml-1">Overdue</p>
            </div>
          </div>

          <TaskProgressCard completed={data.completed} total={data.total} />
        </div>
      </div>
    </div>
  );
};

export default App;