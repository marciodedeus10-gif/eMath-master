import React from 'react';
import { View, Text, TextInput, StyleSheet} from 'react-native';

export default function InputPersonalizado({
    legenda,
    textoTemporario,
    valor,
    aoAlterarValor,
    ehSenha = false
})
{
    return (
        <View style={entrada.container}>
            {legenda && <Text>{legenda}</Text>}

            <View style={estilos.container}>
                <TextInput 
                    placeholder={textoTemporario}
                    value={valor}
                    onChangeText={aoAlterarValor}
                    secureTextEntry={ehSenha}
                />
            </View>
        </View>
    );
}

const estilos = StyleSheet.create({
    container: {
        marginVertical: 10
    },
    legenda: {
        fontWeight:'bold'
    },
        marginBottom: 5
        entradaContainer: {
        
    },
    entrada:{}
});
