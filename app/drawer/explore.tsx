import { Ionicons } from '@expo/vector-icons';
import { DrawerActions } from '@react-navigation/native';
import { useNavigation } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function TabTwoScreen() {
    const [darkmode, setDarkmode] = useState(false)
    const theme = () => {
        setDarkmode(!darkmode)
    }
    const navigation = useNavigation();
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


        </ScrollView>
    );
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
    headerImage: {
        color: '#808080',
        bottom: -90,
        left: -35,
        position: 'absolute',
    },
    titleContainer: {
        flexDirection: 'row',
        gap: 8,
    },
});
