import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/taskActions";
import { v4 as uuidv4 } from "uuid";

const AddTask = () => {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (description.trim() === "") return;
    dispatch(addTask({ id: uuidv4(), description, isDone: false }));
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add a task"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default AddTask;
