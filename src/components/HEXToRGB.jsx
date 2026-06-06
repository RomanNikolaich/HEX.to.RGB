import { useState, useRef } from 'react';
import './HEXToRGB.css';

export function HEXToRGB() {
    const [inputValue, setInputValue] = useState('');
    const [bgColor, setBgColor] = useState('#ffffff');
    const [rgbText, setRgbText] = useState('');
    const [error, setError] = useState(false);

    const colorRef = useRef(null);

    const isValidHex = (val) => /^#[0-9A-Fa-f]{6}$/.test(val);

    const onColorChange = (e) => {
        let value = e.target.value;
        
        if (value && !value.startsWith('#') && value.length > 0) {
            value = '#' + value;
        }
        
        if (value.length > 7) return;
        
        setInputValue(value);
        
        if (value.length === 7) {
            if (isValidHex(value)) {
                setBgColor(value);
                setRgbText(colorRef.current.style.backgroundColor);
                setError(false);
            } else {
                setBgColor('#ff0000');
                setRgbText('Ошибка! Неверный формат HEX');
                setError(true);
            }
        } else {
            setRgbText('');
            setError(false);
        }
    };

    return (
        <div ref={colorRef} className={`box ${error ? 'error' : ''}`} style={{ backgroundColor: bgColor }}>
            <input 
                type='text' 
                value={inputValue} 
                onChange={onColorChange}
                placeholder="#FFFFFF"
                maxLength={7}
            />
            {rgbText && <div className="rgb-value">{rgbText}</div>}
        </div>
    )
};