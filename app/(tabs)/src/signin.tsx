import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const login=()=>{
    return(
        <View style={styles.container5}>
            <View style={styles.header}>
            <Text style={styles.logintitle}> PADHNEAI</Text>
            <Text style={styles.loginsubtext}>Sign in to continue to your account</Text>
            </View>
            <View style={styles.form} >
            <View style={styles.container6}>
            <Text style={styles.inputlabel}>Email Address</Text>
            <TextInput 
            placeholder='you@gmail.com'
            style={styles.inputcontrol}
            />
            </View>
            <View style={styles.container6}>
            <Text style={styles.inputlabel}>Password</Text>
            <TextInput 
            placeholder='password'
            style={styles.inputcontrol}
            />
            </View>
            <View style={styles.formaction}>
                <TouchableOpacity>
                    <View style={styles.btn}>
                        <Text style={styles.btntxt}>Log In</Text>
                    </View>
                </TouchableOpacity>
            </View>
            
        </View>
        </View>
        
    )
}

const styles=StyleSheet.create({
container5:{
  flex:1,
  padding:24,
  
},
header:{
    marginTop:170,
    justifyContent:'center',
    alignItems:'center',
   
},
logintitle:{
  fontSize:32,
  fontWeight:'900',
  color:'#2B547E',
  marginBottom:6,

},
loginsubtext:{
    fontSize:15,
    color:'#52595D',
    fontWeight:'500',
},
container6:{
    marginBottom:16,

},
inputlabel:{
    fontSize:17,
    fontWeight:'700',
    color:'#222',
    marginBottom:8
},
inputcontrol:{
    height:44,
    backgroundColor:'#fff',
    paddingHorizontal:16,
    borderRadius:12,
    fontSize:15,
    fontWeight:'500',
    color:'#222'
},
btn:{
    backgroundColor:'#075eec',
    borderRadius:8,
    borderWidth:1,
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    paddingVertical:10,

},
btntxt:{
    fontSize:18,
    color:'#fff',
    fontWeight:'600'
},
form:{
    marginBottom:24,
    flex:1
},
formaction:{
    marginVertical:24
},
formfooter:{
    fontSize:17,
    fontWeight:'600',
    color:'#222',
    textAlign:'center',
}
})
export default login