import React from 'react';
import './Button.css';

const Button = ({ onClick }) => {
// Кнопка с событием onClick.
    return (
        <button className="custom-button" onClick={onClick}>
            Очистить
        </button>
    );
};

export default Button;