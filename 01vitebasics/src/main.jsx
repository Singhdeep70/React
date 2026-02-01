import React from 'react'
import ReactDOM from 'react-dom/client'
// import {jsx as _jsx} from "react/jsx-dev-runtime.js"
import App from './App.jsx'



function MyApp(){
  return(
    <h1>Harshdeep!!!</h1>
  )
}


// const ReactElement = {
//   type: 'a',
//   props: {
//       href: 'https://google.com',
//       target: '_blank'
//   },
//   children: 'Click me to visit google'
// };

const anotherElement = (


  <a href="https://google.com" target='_blank'>Visit google</a>

)

const anotherUser = "Harshdeep79"

const ReactElement = React.createElement(
  'a',
  {href: 'https://google.com',target: '_blank'},'Click me to visit google',
  anotherUser

  // injected by Babel ('Transpiler')
)

ReactDOM.createRoot(document.getElementById('root')).render(
  // <React.StrictMode>
    // <MyApp />
    ReactElement
    // anotherElement
    // <App />
  //</React.StrictMode>,
)
