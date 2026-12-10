import {useRef} from 'react';

function Input() {
    const inputRef = useRef(null);

    const handleFocus = () => {
        inputRef.current.focus();
    };

    const handleClear = () => {
        inputRef.current.value='';
    }
    return (
        <div>
            <input type="text" ref={inputRef} />
            <button onClick={handleFocus}>Focus </button>
            <button onClick={handleClear}>Clear</button>
        </div>
    );
}

export default Input;