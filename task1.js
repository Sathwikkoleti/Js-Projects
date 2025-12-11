const TaskManager = (()=>{

    let arr = [];
    let index = 1;
    
    const addTask = (name,status)=>{
        const newTask = {
            ID : index++,
            Title : name.trim(),
            Completed : status
        }
        arr = [...arr,newTask]
        console.log(`newTask ID: ${newTask.ID}\n newTask Title: ${newTask.Title}\n newTask Completed: ${newTask.Completed}` );
        console.log(arr);
        return newTask
    };
    const removeTask = (ID)=>{
        const len = arr.length;
        arr = arr.filter(task => task.ID !== ID);

        if(len === arr.length){
            console.log(`Check the Id : ${ID}`)
            return false;
        }

        console.log(`ID ${ID} is deleted`);
        console.log(arr)
        return true;
    };
    const searchTask = (name)=>{
        const title = name.toLowerCase();
        const search = arr.filter(task => 
      task.Title.toLowerCase().includes(title)
    );
    console.log(search)
        return search;
    }
    const countCompletedTask = () => {
        const count = arr.reduce((total, task) => {
      return task.Completed ? total + 1 : total;
    }, 0);

    console.log(`Completed tasks: ${count} out of ${arr.length}`);
    return count;
    };


    return {
        addTask,
        removeTask,
        searchTask,
        countCompletedTask
    };
    
})();
TaskManager.addTask('yoga',true)
TaskManager.addTask('Learn JS',false)
TaskManager.addTask('watch Movie',true)
TaskManager.addTask('Project',true)

// TaskManager.removeTask(1)

TaskManager.searchTask('yoga')

TaskManager.countCompletedTask()