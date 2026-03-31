import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import {Banco} from './conf/confBanco';
import { useEffect} from 'react' ;
 
export default function App() {

  useEffect(() =>{
    async function main() {
      const db = await Banco();      
    }
    fetch('http://localhost:8000/api/tabela-limpa')
            .then(resposta => resposta.json())
            .then(dadosLimpos => {
                setDados(dadosLimpos);
                setCarregando(false);
            })
            .catch(erro => {
                console.error("Erro ao buscar dados do Python:", erro);
                setCarregando(false);
            });
    
  }, [])

  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
