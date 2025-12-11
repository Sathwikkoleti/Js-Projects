function Timer(seconds){

return new Promise((resolve, reject) => {
    if (typeof seconds !== 'number' || isNaN(seconds)) {
      reject(new Error('Input must be a valid number'));
      return;
    }

    if(seconds < 0){
        reject(new Error('Time cannot be Negative'));
        return;
    }

    let remaining = seconds;

    const time = ()=>{
        console.log(`Timer Ends in ${remaining} seconds` )

        remaining--;

        if(remaining === 0){
            console.log('The Timer Ended');
            resolve('Countdown Completed');
            return;
        }
        else{
            setTimeout(time, 1000);
        }
    }
    time();
});
}
Timer(10)