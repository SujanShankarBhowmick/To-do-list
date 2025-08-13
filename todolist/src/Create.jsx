import React, { useState } from 'react';
import axios from 'axios';

function Create() {
  const [task, setTask] = useState('');

  const handleAdd = () => {
    if (!task.trim()) return; // prevent empty tasks

    axios.post('http://localhost:3001/add', { task })
      .then(result => {
        location.reload()
        console.log(result.data);
        setTask(''); // clear input after adding
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="create_form">
      <input
        type="text"
        placeholder="Enter Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button type="button" onClick={handleAdd}>
        Add
      </button>
    </div>
  );
}

export default Create;
