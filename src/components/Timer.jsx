import React from 'react';

const Timer = () => {
    const [hours, setHours] = React.useState(0);
    const [minutes, setMinutes] = React.useState(0);
    const [seconds, setSeconds] = React.useState(0);
    const [milliseconds, setMilliseconds] = React.useState(0);
    const [isRunning, setIsRunning] = React.useState(false);
   React.useEffect(() => {
    if (!isRunning) return;
    
    const interval = setInterval(() => { 
        setMilliseconds((prev) => {
            if (prev >= 999) {
                setSeconds(s => {
                    if (s >= 59) {
                        setMinutes(m => {
                            if (m >= 59) {
                                setHours(h => h + 1);
                                return 0;  
                            }
                            return m + 1;
                        });
                        return 0;
                    }
                    return s + 1;
                });
                return 0;
            }
            return prev + 1;
        });
    }, 1);

    return () => clearInterval(interval); 
}, [isRunning]);  

const reset = () => {  
    setIsRunning(false);
    setHours(0);
    setMinutes(0);
    setSeconds(0);
    setMilliseconds(0);
};
    return (
        <div className='timer'>
            <h1>{hours.toString().padStart(2, '0')}:{minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}:{milliseconds.toString().padStart(3, '0')}</h1>
            <div className="btn">
            <button onClick={() => setIsRunning(true)}>Start</button>
            <button onClick={() => setIsRunning(false)}>Stop</button>
            <button onClick={reset}>Reset</button>
            </div>
        </div>
    );
};

export default Timer;