// rafce
import React from 'react';
import './styles.css'

interface Props {
    value: number | null;
    setValue: React.Dispatch<React.SetStateAction<number | null>>;
    handleConvert: (e: React.FormEvent<HTMLFormElement>) => void;
}

const InputField: React.FC<Props> = ({ value, setValue, handleConvert }) => {
    return (
        <form className='input' onSubmit={handleConvert}>
            <input type="input" placeholder="Enter value to convert" className='input_box' value={value ?? ''} onChange={(e) => { e.target.value }} />
            <select className='input_dropdown' placeholder='"Select Unit' >
                <option value="meters">Meters</option>
                <option value="kilometers">Kilometers</option>
                <option value="feet">Feet</option>
                <option value="yards">Yards</option>
            </select>
            <button type="submit" className='convert_button'>Convert</button>
        </form>  
    );
}

export default InputField;