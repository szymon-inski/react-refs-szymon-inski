import OPERATORS from './operators'
import React, {useEffect, useRef, useState} from 'react';

import './input.css';


export default function Input() {

    const numberRef = useRef(null);
    const codeRef = useRef(null);
    const [operatorNum, setOperatorNum] = useState('');
    const [number, setNumber] = useState('');

    useEffect(() => {
        codeRef.current.focus();
    }, []);

    useEffect(() => {
        if (operatorNum.length > 1) {
            numberRef.current.focus();
        }
    }, [operatorNum]);


    const handleChangeOperator = (e) => {
        const filtered = e.target.value.replace(/\D/g, "").slice(0, 2)
        setOperatorNum(filtered);
    }
    const handleChangeNumber = (e) => {
        const filtered = e.target.value.replace(/\D/g, "").slice(0, 7)
        setNumber(filtered);
    }

    const operatorName = () => {
        if (operatorNum.length < 2) return null;
        return OPERATORS[operatorNum] ?? 'Unknown';
    }

    const doneNumber = () => {
        if (operatorNum.length === 2 && number.length > 6) {
            return '✔️'
        } else return '-'
    }



    return <div>
        <span className="operator-name" data-testid="operator-name">{operatorName()}</span>
        <span>+38 0</span>
        <input
            className="operator-input"
            type="text"
            data-testid="operator-input"
            ref={codeRef}
            value={operatorNum}
            onInput={handleChangeOperator}
        />
        <span className="check-icon" data-testid="check-icon"> {doneNumber()} </span>
        <input
            className="phone-input"
            type="text"
            data-testid="phone-input"
            ref={numberRef}
            value={number}
            onInput={handleChangeNumber}
        />
    </div>;
}



