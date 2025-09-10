import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Tarjeta({ texto = "Tarjeta" }) {
    const [activo, setActivo] = useState(false);

    return (
        <TouchableOpacity
            onPress={() => setActivo(!activo)}
            style={[
            styles.tarjeta,
            {
                backgroundColor: activo ? "#1976d2" : '#f5f5f5',
                borderColor: activo ? "#1565c0" : "#e0e0e0",
                borderWidth: 2,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
            }
            ]}
        >
            <Text style={{ color: activo ? "#ffffff" : "#212121", fontWeight: "600", fontSize: 18 }}>
            {texto}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    tarjeta: {
        width: 200,
        height: 100,
        justifyContent: "center",
        padding: 20,
        borderRadius: 10,
        alignItems: "center",
        margin: 10,
        elevation: 2,
    },
});