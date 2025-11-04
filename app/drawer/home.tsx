import { Feather, FontAwesome, Ionicons } from '@expo/vector-icons';
import { DrawerActions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Link, useNavigation } from 'expo-router';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
const Stack = createNativeStackNavigator
const App = (props: any) => {
  const [darkmode, setDarkmode] = useState(false)
  const navigation = useNavigation();
  const theme = () => {
    setDarkmode(!darkmode)
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: darkmode ? '#000' : '#fff' }]}>
      <View style={styles.header}>
        <Text style={styles.logo}> PADHNEAI</Text>
        <TouchableOpacity onPress={theme}>
          <Ionicons name={darkmode ? "sunny-outline" : "moon-outline"} size={20} color={darkmode ? "#FFD700" : "#000"} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())} style={styles.menu}>
          <Ionicons name="menu" size={32} color="black" />
        </TouchableOpacity>
      </View>
      <View style={styles.line}></View>
      <View style={[styles.container2, , { backgroundColor: darkmode ? '#000' : '#fff' }]}>
        <Text style={styles.maintext}>Nepal's All- in- One Learning Platform</Text>
        <Text style={styles.subtext}>Bilingual notes, question banks, AI-powered study support, and online
          courses-everything Nepali students need to learn, prepare, and succeed.
        </Text>
        <View style={{ margin: 30, marginTop: 50 }}>
          <Link href="/src/signin" asChild>
            <TouchableOpacity style={styles.op2}>
              <Text style={[styles.op2Text]}>Start Learning Now AI</Text>
            </TouchableOpacity>
          </Link>

        </View>
        <TouchableOpacity>
          <Text style={styles.op2}>Explore Q/A Sets</Text>
        </TouchableOpacity>
        <View style={styles.opacity2}>
          <TouchableOpacity>
            <Text style={styles.red}> AI-Powered </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.green}>Exam Ready </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.opacity2}>
          <TouchableOpacity>
            <Text style={styles.yellow}>10 Sets Q/A </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.pink}>Student-Friendly </Text>
          </TouchableOpacity>
        </View>
        <Image
          source={require('../Image/student2.webp')}
          style={styles.image}
        />
        <View style={styles.about}>
          <Text style={styles.title2}> About</Text>
          <Text style={styles.title3}>PadhneAI</Text>
        </View>
        <Text style={styles.subtext2}>Starting with SEE & AI, growing into Nepal's complete
          education platform
        </Text>
        <View style={styles.container3}>
          <View style={styles.card}>
            <Ionicons name="book-outline" size={28} color={'#EDE7EF'} />
            <View style={styles.textcontainer}>
              <TouchableOpacity>
                <Text style={styles.text1}>Question Bank</Text>
                <Text style={styles.text2}>SEE & AI</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.card}>
            <FontAwesome name="graduation-cap" size={24} color="#E0E7EF" />
            <View style={styles.textcontainer}>
              <TouchableOpacity>
                <Text style={styles.text1}>Detailed Solutions</Text>
                <Text style={styles.text2}>Step by Step</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.card}>
            <Feather name="search" size={26} color="#E0E7EF" />
            <View style={styles.textcontainer}>
              <TouchableOpacity>
                <Text style={styles.text1}>Easy Navigation</Text>
                <Text style={styles.text2}>Find Answers Fast</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <TouchableOpacity>
          <Text style={styles.text3}> Starting Our Journey</Text>
        </TouchableOpacity>
        <Text style={styles.title2}>Building Nepal's Most Comprehensive  Education Platform</Text>
        <Text style={styles.subtext2}>PadhneAI begins with a focused mission: helping students excel in their SEE and AI examinations through comprehensive past year
          questions and detailed solutions. This is just our starting point.
        </Text>


        <View style={styles.offerbox}>
          <Text style={styles.title4}>What We Offer Now:</Text>
          <View style={styles.listItem}>
            <Ionicons name="checkmark-circle-outline" size={20} color='#2b6cb0' />
            <Text style={styles.text4}>SEE past year questions with detailed solutions</Text>
          </View>
          <View style={styles.listItem}>
            <Ionicons name="checkmark-circle-outline" size={20} color='#2b6cb0' />
            <Text style={styles.text4}>AI level examination preparation materials</Text>
          </View>
          <View style={styles.listItem}>
            <Ionicons name="checkmark-circle-outline" size={20} color='#2b6cb0' />
            <Text style={styles.text4}>Step-by-step explanations for better understanding</Text>
          </View>
          <View style={styles.listItem}>
            <Ionicons name="checkmark-circle-outline" size={20} color='#2b6cb0' />
            <Text style={styles.text4}>Easy-to-navigate platform for quick access</Text>
          </View>
        </View>
        <TouchableOpacity  >
          <Text style={[styles.text3, { backgroundColor: '#2b6cb0', color: '#fff' }]}>Start Practicing Now</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={[styles.text3, { marginTop: 50, fontWeight: 'bold' }]}>Our Vision </Text>
        </TouchableOpacity>
        <Text style={[styles.title2, { padding: 30, textAlign: 'center' }]}>The Future of PadhneAI</Text>
        <Text style={[styles.subtext2, { textAlign: 'center' }]}> We're not just building a question bank. We're creating Nepal's most comprehensive education platform
          that will eventually reach students across borders.</Text>
        <View style={styles.offerbox}>

          <Text style={styles.title4}> Entrance Preparation</Text>
          <Text style={styles.text5}>Complete preparation materials for +2, Bachelor's, and all entrance examinations across Nepal</Text>
        </View>
        <View style={styles.offerbox}>
          <Text style={styles.title4}> Mobile Application</Text>
          <Text style={styles.text5}>Native mobile apps for iOS and Android to learn anytime,anywhere</Text>
        </View>
        <View style={styles.offerbox}>
          <Text style={styles.title4}> Complete EdTech Platform</Text>
          <Text style={styles.text5}> Comprehensive education solutions covering all levels and subjects in Nepal</Text>
        </View>
        <View style={styles.offerbox}>
          <Text style={styles.title4}> Beyond Borders</Text>
          <Text style={styles.text5}>Expanding internationally to help students across South Asia and beyond</Text>
        </View>
        <View style={styles.container4}>
          <Text style={styles.title5}>Our Mission</Text>
          <Text style={styles.text6}>Starting with Nepal's SEE and AI examinations, we're building towards
            becoming the most trusted education platform in Nepal. Our goal is
            to cover every education level, every entrance exam, and every skill students
            need to succeed-first across Nepal, then beyond borders. We believe quality education
            resources should be accessible to every student, everywhere.
          </Text>
        </View>
      </View>

    </ScrollView>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  header: {
    marginTop: 60,
    margin: 30,
    flexDirection: "row",
    justifyContent: 'space-between'

  },
  logo: {
    fontSize: 30,
    fontWeight: '900',
    color: '#154038',

  },
  container2: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    flexDirection: 'column',
    backgroundColor: '#FFF5F5'

  },
  line: {
    height: 2,
    backgroundColor: '#E5E7EB',
    marginVertical: 5,
    marginHorizontal: 16,
    borderRadius: 2
  },
  menu: {
    alignItems: 'flex-end',

  },
  maintext: {
    fontSize: 45,
    fontWeight: '800',
    color: '#154038',
    textAlign: 'center',

  },
  subtext: {
    fontSize: 20,
    color: 'black',
    textAlign: 'center',
    marginTop: 20
  },
  op1: {
    backgroundColor: '#C0C0C0',
    margin: 30,
    fontSize: 20,
    padding: 40,
    borderRadius: 30,
    fontWeight: 'bold',
    color: '#154038',
  },
op2: {
  backgroundColor: '#FFFFFF',
  paddingVertical: 16,
  paddingHorizontal: 40,
  borderRadius: 40,
  borderColor: '#154038',
  borderWidth: 2,
  alignItems: 'center',
  justifyContent: 'center',
  elevation: 2,
  marginBottom: 20,
},
op2Text: {
  fontSize: 20,
  fontWeight: '600',
  color: '#154038',
  textAlign: 'center',
},

  opacity2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 20,
    margin: 10
  },
  red: {
    fontSize: 20,
    backgroundColor: '#E41B17',
    padding: 12,
    color: '#FFFFFF',
    borderRadius: 40
  },
  green: {
    fontSize: 20,
    backgroundColor: '#154038',
    padding: 12,
    color: '#FFFFFF',
    borderRadius: 40
  },
  yellow: {
    fontSize: 20,
    backgroundColor: '#E9AB17',
    padding: 12,
    color: '#FFFFFF',
    borderRadius: 40
  },
  pink: {
    fontSize: 20,
    backgroundColor: '#FF69B4',
    padding: 12,
    color: '#FFFFFF',
    borderRadius: 40
  },
  image: {
    height: 300,
    width: 300,
    resizeMode: 'contain'
  },
  about: {
    flexDirection: 'row',
    gap: 1,
    justifyContent: 'space-between'
  },
  title2: {
    margin: 5,
    marginTop: 50,
    fontSize: 30,
    fontWeight: '700'
  },
  title3: {
    margin: 5,
    marginTop: 50,
    fontSize: 30,
    fontWeight: '700',
    color: '#52595D'
  },
  subtext2: {
    margin: 10,
    fontSize: 20,
    color: '#686A6C'
  },
  container3: {
    backgroundColor: '#29465B',
    borderRadius: 20,
    padding: 20,
    margin: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5
  },
  card: {
    backgroundColor: '#566D7E',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 15,
    marginBottom: 15
  },
  textcontainer: {
    marginLeft: 12

  },
  text1: {
    color: '#C9D6DF',
    fontSize: 14
  },
  text2: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold'
  },

  text3: {
    backgroundColor: '#C0C0C0',
    textAlign: 'left',
    fontSize: 18,
    color: '#566D7E',
    padding: 10,
    borderRadius: 25
  },

  offerbox: {
    backgroundColor: '#f7fafc',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 20
  },
  title4: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    color: '#1a202c'
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8
  },
  text4: {
    fontSize: 15,
    color: '#2d3748',
    marginLeft: 8,
    alignItems: 'center'
  },
  text5: {
    fontSize: 16,
    color: '#686A6C'
  },
  container4: {
    flex: 1,
    backgroundColor: '#2B547E',
    borderRadius: 10
  },
  title5: {
    fontSize: 28,
    textAlign: 'center',
    color: '#fff',
    fontWeight: '700',
    margin: 20
  },
  text6: {
    fontSize: 20,
    textAlign: 'center',
    color: '#fff',
    padding: 25
  },

})
export default App