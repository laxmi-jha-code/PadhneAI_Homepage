import { StyleSheet, Text, View } from 'react-native';

const paper=()=>{
    return(
        <View style={styles.container}>
            <Text style={styles.text}> This page contains past papers !</Text>
        </View>
    )
}
const styles=StyleSheet.create({
container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center'
},
text:{
    fontSize:50,
    fontWeight:'800',
    textAlign:'center'
}
})
export default paper