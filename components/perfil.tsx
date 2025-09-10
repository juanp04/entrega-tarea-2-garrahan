import React, { useState } from "react";

const Perfil: React.FC = () => {
    const [nombre, setNombre] = useState("Juan Pérez");
    const [modalAbierto, setModalAbierto] = useState(false);
    const [nuevoNombre, setNuevoNombre] = useState(nombre);

    const abrirModal = () => {
        setNuevoNombre(nombre);
        setModalAbierto(true);
    };

    const cerrarModal = () => {
        setModalAbierto(false);
    };

    const guardarNombre = () => {
        setNombre(nuevoNombre);
        cerrarModal();
    };

    return (
        <div className="perfil-container">
            <h2 className="perfil-nombre">{nombre}</h2>
            <button className="perfil-btn" onClick={abrirModal}>
                Cambiar nombre
            </button>

            {modalAbierto && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Cambiar nombre</h3>
                        <input
                            type="text"
                            value={nuevoNombre}
                            onChange={(e) => setNuevoNombre(e.target.value)}
                            className="modal-input"
                        />
                        <div className="modal-actions">
                            <button className="modal-btn" onClick={guardarNombre}>
                                Guardar
                            </button>
                            <button className="modal-btn" onClick={cerrarModal}>
                                Cancelar
                            </button>
                        </div>
                    </div>
                </div>
            )}
            <style>{`
                    .perfil-container {
                        padding: 20px;
                        max-width: 340px;
                        margin: 40px auto;
                        background: '#f5f5f5';
                        border-radius: 8px;
                        box-shadow: 0 2px 8px rgba(0,0,0,0.08);
                        text-align: center;
                    }
                    .perfil-nombre {
                        font-weight: 600;
                        margin-bottom: 12px;
                        font-size: 2rem;
                        font-family: "Segoe UI", "Arial", sans-serif;
                        color: #222;
                    }
                    .perfil-btn {
                        padding: 8px 20px;
                        background: #2563eb;
                        color: #fff;
                        border: none;
                        border-radius: 6px;
                        cursor: pointer;
                        font-size: 1rem;
                        margin-top: 8px;
                        transition: background 0.2s;
                    }
                    .perfil-btn:hover {
                        background: #1e40af;
                    }
                    .modal-overlay {
                        position: fixed;
                        top: 0;
                        left: 0;
                        width: 100vw;
                        height: 100vh;
                        background: rgba(0,0,0,0.18);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        z-index: 1000;
                    }
                    .modal-content {
                        background: #fff;
                        padding: 28px 20px;
                        border-radius: 8px;
                        min-width: 280px;
                        box-shadow: 0 4px 16px rgba(0,0,0,0.10);
                        text-align: center;
                    }
                    .modal-input {
                        width: 100%;
                        padding: 8px;
                        margin-bottom: 14px;
                        border: 1px solid #d1d5db;
                        border-radius: 6px;
                        font-size: 1rem;
                    }
                    .modal-actions {
                        display: flex;
                        gap: 10px;
                        justify-content: center;
                    }
                    .modal-btn {
                        padding: 8px 16px;
                        background: #2563eb;
                        color: #fff;
                        border: none;
                        border-radius: 6px;
                        cursor: pointer;
                        font-size: 1rem;
                        transition: background 0.2s;
                    }
                    .modal-btn:hover {
                        background: #1e40af;
                    }
                `}</style>
        </div>
    );
};

export default Perfil;