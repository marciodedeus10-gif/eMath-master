import { View, Text, Button } from 'react-native';
import InputPersonalizado from '../components/InputPersonalizado';

function Telalogin({navigation}) {
    return (
        <View>
            <Text>Tela de Login</Text>

            <InputPersonalizado
                legenda="Email"
                textoTemporario="Digite seu email"
                valor=""
                aoAlterarValor={() => {}}
            />

            <InputPersonalizado 
                legenda="Senha"
                textoTemporario="digite seu senha"
                valor=""
                aoAlterarValor={() => {}}
                ehSenha={true}
            
            />

            <Button
                title="ir para Cadastro"
                onPress={() => navigation.navigate('Cadastro')}
            />
            <Button
                title="Ir para Descobrir"
                onPress={()=> navigation.navigate('Descobrir')}
            />

        </View>
    );
}

export default Telalogin;