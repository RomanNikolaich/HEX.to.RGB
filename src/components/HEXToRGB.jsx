/*import { useState, useRef, useEffect } from 'react';
import './HEXToRGB.css';


export function HEXToRGB() {
    const [color, setColor] = useState('#CD5C5C');
    const colorRef = useRef(null);
    const [rgbText, setRgbText] = useState('');

    const isValidHex = (val) => /^#[0-9A-Fa-f]{6}$/.test(val);
    useEffect(() => {
        // Проверяем только если введено ровно 7 символов
        if (color.length === 7) {
            if (isValidHex(color)) {
                setRgbText(colorRef.current.style.backgroundColor);
            } else {
                setRgbText('Ошибка!');
            }
        } else if (color.length < 7) {
            // Очищаем текст, пока не ввели все 7 символов
            setRgbText('Ошибка!');
        }
    }, [color]);

    const onColor = e => {
        if (isValidHex(e.target.value)) {
            setColor(e.target.value);
        }
    };

    return (
        <div ref={colorRef} className='box' style={{ backgroundColor: color }}>
            <input type='text' value={color} onChange={onColor}/>
            <div>{rgbText}</div>
        </div>
    )
};*/

import { useState, useRef, useEffect } from 'react';
import './HEXToRGB.css';

export function HEXToRGB() {
    const [inputValue, setInputValue] = useState('#CD5C5C');
    const [bgColor, setBgColor] = useState(inputValue);
    const [rgbText, setRgbText] = useState('');

    const colorRef = useRef(null);
    
    const isValidHex = (val) => /^#[0-9A-Fa-f]{6}$/.test(val);
    
    useEffect(() => {
        if (inputValue.length === 7) {
            if (isValidHex(inputValue)) {
                setBgColor(inputValue);
                setRgbText(colorRef.current.style.backgroundColor);
            } else {
                setRgbText('Ошибка!');
            }
        } else {
            setRgbText('Ошибка!');
        }
    }, [inputValue]);

    const onColorChange = (e) => {
        setInputValue(e.target.value);
    };

    return (
        <div ref={colorRef} className='box' style={{ backgroundColor: bgColor }}>
            <input type='text' value={inputValue} onChange={onColorChange}/>
            <div>{rgbText}</div>
        </div>
    )
};
