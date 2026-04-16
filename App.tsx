import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { TextInput } from 'react-native';
import { Button } from 'react-native';
import { useState } from 'react';
import { Alert } from 'react-native';

export default function App() {
  const [email, setEmail]=useState<string>("");
  const [auth, setAuth]=useState <boolean>(false);

  if (auth){
    return(
      <View style={styles.container}> 
        <Text>Seja bem vindo {email}</Text>
        <Button title="sair"onPress={() => {setAuth(false), setEmail("") }} />
        
      </View>
      )
  }

  return (
    <View style={styles.container}>

      <Text>Digite o email:</Text>
      <TextInput value= {email} placeholder="Email" onChangeText={(text)=>setEmail(text)}/>
      <Button title="Login" onPress={() => setAuth(true) } disabled={!email} />
      

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e7c2d6',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
