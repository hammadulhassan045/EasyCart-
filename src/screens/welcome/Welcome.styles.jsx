import { StyleSheet } from "react-native"
const styles = StyleSheet.create({
    main: {
        padding: 20,
        margin: 15,
        width: 335,
        height: 160,
        borderRadius: 20,

        backgroundColor: '#25948c',
        shadowOpacity: 0.25,
        shadowRadius: 5,
        elevation: 8,
    },
    intro: {
        fontWeight: 'bold',
        fontSize: 25,
        color: '#ececec',
    },
    introtext: {
        marginTop: 10,
        textAlign: 'justify',
        color: '#ffffff',
        fontSize: 15,
        fontWeight: 'bold'

    },
    head: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#f7f7f7',
        width: 'auto',
        height: 40,
        backgroundColor: '#25948c',
        textAlign: 'left',
    },
    product: {
        padding: 10,
        margin: 17,
        width: 330,
        height: 260,
        borderRadius: 20,
        backgroundColor: '#ffffff',
        shadowOpacity: 0.25,
        shadowRadius: 5,
        elevation: 8,

    },
    img: {
        width: 300,
        height: 150,
        borderRadius: 10

    },
    imgtxt: {
        marginTop: 5,
        fontSize: 25,
        color: '#25948c',
        fontWeight: 'bold',
        textAlign: 'left'

    },
    btn1: {
        color: '#ffff',
        fontSize: 15,
        fontWeight: 'bold',
        textAlign: 'center',

    },
    btn2: {
        marginTop: 5,
        backgroundColor: '#3c9a8a',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 30,
        width: 300,

    },



})
export default styles;