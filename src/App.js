import React, { useRef } from 'react';
import Button from './components/Button';
import Input from './components/Input';
import './App.css';

function App() {
	
	const inputRef = useRef(null);
	// Объявление хука, позволяющего хранить ссылку на значение, которое не нужно рендерить.

	const handleClear = () => { // Очистка данных
		if (inputRef.current) {
			inputRef.current.value = '';
		}
    console.log('Data erased') // Для демонстрации работы кнопки и функции.
	};
	
	return (
		<div className="app-container">
			<Input ref={inputRef} placeholder="Введите текст..." />
			<Button onClick={handleClear} />
		</div>
	);
}

export default App;