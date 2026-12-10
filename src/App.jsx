
import './App.css'
import ProfileCard from './components/ProfileCard/ProfileCard'
import Counter from './components/counter/Counter'
import Greeting from './components/Greeting/Greeting'
import Login from './components/Login/Login'
import StudentList from './components/StudentList/StudentList'
import Timer from './Timer/Timer'
import Input from './InputRefHook/Input'
import Square from './UseMemo/Square'
function App() {
  
  return (
    <>
    {/* <h1>Profile Card</h1>
    <ProfileCard  name="John Doe" role="Full Stack Developer" skills="React, JavaScript, Node.js"/>
    <ProfileCard name="Rohan Sharma" role="Frontend Developer" skills="React, HTML, CSS"/>
    <ProfileCard name="Amit Singh" role="Backend Developer" skills="Node.js, Express, MongoDB"/> */}
    {/* <Counter /> */}
    {/* <Greeting /> */}
    {/* <Login /> */}
    {/* <StudentList /> */}
    {/* <Timer /> */}
    {/* <Input /> */}
    <Square />
    </>
  )
}

export default App


// import { useRef } from "react";

// function App() {
//     const countRef = useRef(0);

//     const handleClick = () => {
//         countRef.current++;
//         console.log(countRef.current);
//     };

//     return (
//         <div>
//             <h1>useRef Example {countRef.current}</h1>
//             <button onClick={handleClick}>Increase</button>
//         </div>
//     );
// }

// export default App;