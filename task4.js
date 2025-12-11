const fs = require('fs').promises;

const taskFile = './tasks.json';

const readTaskFile = async () => {
  try {
    const data = await fs.readFile(taskFile, 'utf-8');
    console.log('reading the file is completed.')
    return JSON.parse(data);   
  } catch (error) {
    console.log('This is a parsing error',error)
    return [];
  }
};

const addTask = async (task) => {
  const tasks = await readTaskFile();  
  tasks.push(task);                    

  await fs.writeFile(taskFile,JSON.stringify(tasks, null, 2),'utf-8');

  console.log('Updated list of tasks:', tasks);
  return tasks;
};

const newTask = {
  id: 4,
  title: "Run",
  completed: true
};

addTask(newTask);
