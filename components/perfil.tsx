import React, { useState } from "react";
import { Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Perfil() {
    const [nombre, setNombre] = useState("Juan Pérez");
    const [modalAbierto, setModalAbierto] = useState(false);
    const [nuevoNombre, setNuevoNombre] = useState(nombre);

    const abrirModal = () => {
        setNuevoNombre(nombre);
        setModalAbierto(true);
    };

    const cerrarModal = () => setModalAbierto(false);

    const guardarNombre = () => {
        setNombre(nuevoNombre);
        cerrarModal();
    };

    return (
        <View style={[styles.container, styles.shadow]}>
            <Text style={styles.nombre}>{nombre}</Text>

            <TouchableOpacity style={[styles.boton, styles.shadow]} onPress={abrirModal}>
                <Text style={styles.botonTexto}>Cambiar nombre</Text>
            </TouchableOpacity>

            <Modal
                visible={modalAbierto}
                transparent
                animationType="fade"
                onRequestClose={cerrarModal}
            >
                <View style={styles.overlay}>
                    <View style={[styles.modal, styles.shadow]}>
                        <Text style={styles.modalTitulo}>Cambiar nombre</Text>
                        <TextInput
                            style={styles.input}
                            value={nuevoNombre}
                            onChangeText={setNuevoNombre}
                        />
                        <View style={styles.modalAcciones}>
                            <TouchableOpacity style={[styles.boton, styles.shadow]} onPress={guardarNombre}>
                                <Text style={styles.botonTexto}>Guardar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.boton, styles.shadow]} onPress={cerrarModal}>
                                <Text style={styles.botonTexto}>Cancelar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        maxWidth: 340,
        alignSelf: "center",
        backgroundColor: "#f5f5f5",
        borderRadius: 8,
        marginTop: 40,
        alignItems: "center",
    },
    nombre: {
        fontWeight: "600",
        marginBottom: 12,
        fontSize: 24,
        color: "#222",
    },
    boton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        backgroundColor: "#2563eb",
        borderRadius: 6,
        marginTop: 8,
    },
    botonTexto: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.18)",
        justifyContent: "center",
        alignItems: "center",
    },
    modal: {
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 8,
        minWidth: 280,
        alignItems: "center",
    },
    modalTitulo: {
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 14,
    },
    input: {
        width: "100%",
        borderWidth: 1,
        borderColor: "#d1d5db",
        borderRadius: 6,
        padding: 8,
        fontSize: 16,
        marginBottom: 14,
    },
    modalAcciones: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        marginTop: 10,
    },
    shadow: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 2,
    }
});
