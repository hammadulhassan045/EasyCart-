import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

    background: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#20979348'
    },

    // wrapper for image + form
    card: {
        width: 300,
        alignItems: 'center',
        position: 'relative'
    },

    img: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 3,
        borderColor: '#0d8072',
        position: 'absolute',
        top: -60,
        zIndex: 10
    },

    form: {
        width: 300,
        borderRadius: 15,
        borderColor: '#0d8072',
        borderWidth: 2,
        backgroundColor: '#ffffffb0',
        padding: 20,
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: 70
    },

    text: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#3c9a8a',
        marginBottom: 20,
        textAlign: 'center'
    },

    input: {
        width: 260,
        height: 45,
        borderWidth: 1,
        borderColor: '#555',
        borderRadius: 8,
        paddingHorizontal: 15,
        backgroundColor: '#fff',
        fontSize: 16,
        color: '#000',
        marginBottom: 15
    },

    btn2: {
        marginTop: 10,
        backgroundColor: '#3c9a8a',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 30,
        width: 250
    },

    btn1: {
        color: '#fff',
        fontSize: 15,
        fontWeight: 'bold',
        textAlign: 'center'
    },

    login: {
        color: '#1371e4',
        textDecorationLine: 'underline'
    }

});

export default styles;