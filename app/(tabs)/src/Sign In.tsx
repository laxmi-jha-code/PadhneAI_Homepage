import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

const login=()=>{
    return(
        <View style={styles.container5}>
            <Text style={styles.logintitle}> PADHNEAI</Text>
            <Text style={styles.loginsubtext}>Sign in to continue to your account</Text>
            <Text style={styles.logintext}>Email Address</Text>
            <TextInput 
            placeholder='you@gmail.com'
            />
            <Text>Password</Text>
            <TextInput 
            placeholder='password'
            />
            <Text>Forgot Password?</Text>
            <Button title='Log In'/>
            
        </View>
    )
}

const styles=StyleSheet.create({
container5:{
  flex:1,
  padding:24,
  justifyContent:'center',
  alignItems:'center'
},
logintitle:{
  fontSize:32,
  fontWeight:'700',
  color:'#2B547E'
},
loginsubtext:{

},
logintext:{

}
})
export default login