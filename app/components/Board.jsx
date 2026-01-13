"use client";

import React, { useState } from "react";
import Navbar from "./Navbar";
import Pending from "./Pending";
import InProgress from "./InProgress";
import Completed from "./Completed";

const Board = () => {
  const [pending, setPending] = useState([
    { id: "p1", title: "Eat breakfast" },
    { id: "p2", title: "Go to Gym" },
    { id: "p3", title: "Bathroom" },
    { id: "p4", title: "Complete HW" },
    { id: "p5", title: "Solve DSA" },
  ]);

  const [inProgress, setInProgress] = useState([
    { id: "i1", title: "Collect Groceries" },
    { id: "i2", title: "Go for a ride" },
    { id: "i3", title: "Eat healthy food" },
  ]);

  const [completed, setCompleted] = useState([
    { id: "c1", title: "Take a nap" },
    { id: "c2", title: "Submit Assignment" },
  ]);

  const onDragStart = (e, taskId, from) => {
    e.dataTransfer.setData(
      "application/json",
      JSON.stringify({ taskId, from })
    );
  };

  const onDragOver = (e) => {
    e.preventDefault();
  };

  const moveTask = (taskId, from, to) => {
    if (from === to) return;
    let task;

    // remove from source
    if (from === "pending") {
      task = pending.find((t) => t.id === taskId);
      setPending((prev) => prev.filter((t) => t.id !== taskId));
    } else if (from === "inprogress") {
      task = inProgress.find((t) => t.id === taskId);
      setInProgress((prev) => prev.filter((t) => t.id !== taskId));
    } else if (from === "completed") {
      task = completed.find((t) => t.id === taskId);
      setCompleted((prev) => prev.filter((t) => t.id !== taskId));
    }

    if (!task) return;

    // add to target
    if (to === "pending") setPending((prev) => [...prev, task]);
    if (to === "inprogress") setInProgress((prev) => [...prev, task]);
    if (to === "completed") setCompleted((prev) => [...prev, task]);
  };

  const onDrop = (e, to) => {
    e.preventDefault();
    try {
      const data = JSON.parse(e.dataTransfer.getData("application/json"));
      moveTask(data.taskId, data.from, to);
    } catch (err) {
      // ignore malformed data
    }
  };

  // Create project modal state
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  const openCreate = () => setShowCreate(true);
  const closeCreate = () => {
    setShowCreate(false);
    setNewTitle("");
  };

  const addToPending = () => {
    const title = newTitle.trim();
    if (!title) return;
    const id = `p${Date.now()}`;
    setPending((prev) => [...prev, { id, title }]);
    closeCreate();
  };

  return (
    <>
      <Navbar onCreate={openCreate} />

      <div className="flex justify-between max-w-4xl mx-auto px-4">
        <Pending
          tasks={pending}
          onDragStart={onDragStart}
          onDrop={(e) => onDrop(e, "pending")}
          onDragOver={onDragOver}
        />

        <InProgress
          tasks={inProgress}
          onDragStart={onDragStart}
          onDrop={(e) => onDrop(e, "inprogress")}
          onDragOver={onDragOver}
        />

        <Completed
          tasks={completed}
          onDragStart={onDragStart}
          onDrop={(e) => onDrop(e, "completed")}
          onDragOver={onDragOver}
        />
      </div>

      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={closeCreate} />
          <div className="bg-white p-6 rounded shadow-lg z-10 w-[90%] max-w-md">
            <h3 className="text-lg font-semibold mb-2">Create Project</h3>
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full border px-3 py-2 rounded mb-3"
              placeholder="Task name"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={closeCreate}
                className="px-3 py-2 rounded bg-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={addToPending}
                className="px-3 py-2 rounded bg-emerald-600 text-white"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Board;
