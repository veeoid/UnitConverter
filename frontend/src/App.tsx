
import type React from 'react';
import './App.css'
import InputField from './components/InputField';
import { use, useState } from 'react';

const App: React.FC = () => {
  const [value, setValue] = useState<number | null>(null);

  const handleConvert = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (value){
      setValue(null);
    }
  };

  return <div className='App'>
  <span className='header'>Unit Converter</span>
    <InputField value={value} setValue={setValue} handleConvert={handleConvert}></InputField>
  </div>
}

export default App;
