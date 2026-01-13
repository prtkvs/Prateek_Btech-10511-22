import React from "react";

const InProgress = ({ tasks = [], onDragStart, onDrop, onDragOver }) => {
  return (
    <div className="w-[20vw]">
      <h3 className="text-orange-800 font-bold mb-2">In-Progress</h3>

      <div
        className="bg-amber-50 h-[80vh] rounded-lg p-3 flex flex-col gap-3"
        onDrop={onDrop}
        onDragOver={onDragOver}
      >
        {tasks.map((task) => (
          <div
            key={task.id}
            draggable
            onDragStart={(e) => onDragStart(e, task.id, "inprogress")}
            className="bg-amber-400 p-3 h-[15vh] rounded shadow-2xl text-sm text-white"
          >
            {task.title}
          </div>
        ))}
      </div>
    </div>
  );
};

export default InProgress;
