import React from "react";

interface TaskProgressCardProps {
  completed?: number;
  total?: number;
}

const TaskProgressCard: React.FC<TaskProgressCardProps> = ({ 
  completed, 
  total 
}) => {
  return (
    <div className="flex flex-col justify-between items-center p-4 w-48 h-64 bg-blue-50 border border-blue-100 rounded-lg shadow-sm">
      {/* Main text */}
      <div className="text-center pt-11">
        <p className="text-xl text-gray-500">
          {completed}/{total} hrs
        </p>
        <p className="text-sm text-gray-500 mt-1">
          Spent on Overall <br /> Tasks this Day
        </p>
      </div>

      {/* View all link */}
      <button className="text-sm font-medium text-gray-500 hover:text-blue-600 !bg-transparent !border-none !p-0">
        View All
      </button>
    </div>
  );
};

export default TaskProgressCard;
