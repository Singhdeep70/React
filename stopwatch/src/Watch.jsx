import React from 'react'
import { useRef } from 'react';
import { useState } from 'react'

export default function Watch() {
  const [time, setTime] = useState({'h':0,'m':0,'s':0});
  let ur = useRef(null);

  const constraints = (time) => {
    let newTime = {...time};

    newTime.s++;

    if(newTime.s == 59){
      newTime.s = 0;
      newTime.m++;
    }




    if(newTime.m == 59){
      newTime.m = 0;
      newTime.h++;
    }






    return newTime;
  }

  const increament = () => {
    setTime(constraints);
  }


  const repeatIncrease = () => {

    if(ur.current != null) return;
    ur.current = setInterval(increament,1000);
  }

  const stop = () => {
    clearInterval(ur.current);
  }


  const reset = () => {

    if(ur.current != null){
      clearInterval(ur.current);
      ur.current = null;
      setTime({'h':0,'m':0,'s':0});
    }
    
  }

  return (
    <>
      <h1>{time.h} : {time.m} : {time.s}</h1>
      <button onClick={stop}>STOP</button>
      <button onClick={reset}>RESET</button>
      <button onClick={repeatIncrease}>START</button>
      
    </>
  )
}
