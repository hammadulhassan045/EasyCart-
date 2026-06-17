
import { StyleSheet } from 'react-native';
const styles = StyleSheet.create({

    top: {
        width: 360,
        height: 50,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: ' rgb(61, 203, 175)',
    },
    container: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        width: 210

    },
    btn: {
        backgroundColor: '#3c9a8a',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 10,


    },
    btn1: {
        color: '#ffff',
        fontSize: 15,
        fontWeight: 'bold'

    },
    text: {
        color: '#ffff',
        fontSize: 25,
        fontWeight: 'bold',

    },
    main: {
        padding: 20,
        margin: 15,
        width: 335,
        height: 190,
        borderRadius: 20,

        backgroundColor: '#ffffff',
        shadowOpacity: 0.25,
        shadowRadius: 5,
        elevation: 8,
    },
    intro: {
        fontWeight: 'bold',
        fontSize: 25,
        color: '#25948c',
    },
    introtext: {
        marginTop: 10,
        textAlign: 'justify',

    },
    btn2: {
        marginTop: 10,
        backgroundColor: '#3c9a8a',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 10,
        width: 130

    },
    end: {
        fontWeight: 'bold',
        fontSize: 25,
        color: '#fafafa',
        textAlign: 'center',
        marginTop : 5,
    },
    endtext: {
        padding: 8,
        textAlign: 'justify',
        fontSize : 15

    },
    about: {
        height: 200,
        backgroundColor: '#3c9a8a',
        marginTop: 300,
        textAlign: 'justify',

    }
})

export default styles;