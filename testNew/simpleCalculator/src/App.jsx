import { useState } from 'react';
import './App.css'

function App() {
  const [counter, setCounter] = useState(0);

  const handleButtonClick = () => {
    // if (value === '=') {
    //   try {
    //     setInput(eval(input).toString()); // Using eval for simplicity here; consider a safer alternative for production.
    //   } catch {
    //     setInput('Error');
    //   }
    // } else if (value === 'C') {
    //   setInput('');
    // } else {
    //   setInput((prev) => prev + value);
    // }
    

    setCounter((prevCounter => prevCounter + 1))


    
  };

  return (
    <>
      <div className="button">
        <div className="ansWindow">
        Counter: {counter}
        </div>
        <div onClick={handleButtonClick}>
            <button>
              Counter+1
            </button>
          </div>
        
        
        
      </div>
    </>
  )
}

export default App



// import { useState } from 'react';
// import './App.css';

// function App() {
//   const [input, setInput] = useState('');

//   const handleButtonClick = (value) => {
//     if (value === '=') {
//       try {
//         setInput(eval(input).toString()); // Using eval for simplicity here; consider a safer alternative for production.
//       } catch {
//         setInput('Error');
//       }
//     } else if (value === 'C') {
//       setInput('');
//     } else {
//       setInput((prev) => prev + value);
//     }
//   };

//   return (
//     <>
//       <div className="button">
//         <div className="ansWindow">{input}</div>
//         {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '+', '-', '*', '/', '=', 'C'].map((btn) => (
//           <div
//             key={btn}
//             className="buttons"
//             onClick={() => handleButtonClick(btn)}
//           >
//             {btn}
//           </div>
//         ))}
//       </div>
//     </>
//   );
// }

// export default App;
