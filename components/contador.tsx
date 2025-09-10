import React, { useState } from 'react';

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column' as const,
        alignItems: 'center',
        justifyContent: 'center',
        height: '200px',
        background: '#f5f5f5',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        padding: '24px',
        fontFamily: '"Segoe UI", "Roboto", "Arial", sans-serif',
    },
    contador: {
        fontSize: '2rem',
        fontWeight: 'bold' as const,
        marginBottom: '16px',
        color: '#333',
        fontFamily: '"Segoe UI", "Roboto", "Arial", sans-serif',
    },
    button: {
        padding: '10px 24px',
        fontSize: '1rem',
        background: '#007bff',
        color: '#f5f5f5',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'background 0.2s',
        fontFamily: '"Segoe UI", "Roboto", "Arial", sans-serif',
    },
};

const Contador: React.FC = () => {
    const [contador, setContador] = useState(0);

    const incrementar = () => setContador(contador + 1);

    return (
        <div style={styles.container}>
            <p style={styles.contador}>Contador: {contador}</p>
            <button
                style={styles.button}
                onClick={incrementar}
                onMouseOver={e => (e.currentTarget.style.background = '#0056b3')}
                onMouseOut={e => (e.currentTarget.style.background = '#007bff')}
            >
                Aumentar
            </button>
        </div>
    );
};

export default Contador;