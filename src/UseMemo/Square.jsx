import {useState, useMemo} from 'react';

function Square(){
    const [count,setCount]= useState(0);
    const [dummy,setDummy]= useState(0);
    const square = useMemo(()=>{
        console.log('Calculating square...');
        return count*count;
    }, [count]);
    return (
        <div>
            <input type='number' onChange={(e)=>{
                setCount(Number(e.target.value));
            }} />
            <h1>Display Square : {square}</h1>
            <button onClick={()=>{setDummy(dummy+1)}}>+</button>
        </div>
    );
}

export default Square;
