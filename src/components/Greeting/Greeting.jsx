import {useState} from 'react';
function Greeting(){
    const [name, setName] = useState('');

    return (
        <div>
            <h1>I am in a greeting component</h1>
            <label htmlFor="name">Name</label>
            <input onChange={(e) => setName(e.target.value)} value={name} type = "text" id="name" name="name" placeholder="Enter your name"/>
            <button onClick={() => console.log(name)}>Submit</button>
            <h1>Hello, {name}!</h1>
        </div>
    )
}
export default Greeting; 