import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from './Welcome.styles'
import { ScrollView } from 'react-native'
export default function Welcome() {
  return (
    <ScrollView>

      <View>
        <View style={styles.main}>
          <Text style={styles.intro}>
            Welcome Back!
          </Text>
          <Text style={styles.introtext}>Good Morning!</Text>
          <Text style={styles.introtext}>Your one-stop destination for easy shopping, trusted services, and quality products.</Text>
        </View>
        <Text style={styles.head}> Explore the Products </Text>
        <View>
          <View style={styles.product}>
            <Image source={require('../../../assets/products/1.jpg')}
              style={styles.img}></Image>
            <Text style={styles.imgtxt}>Rs. 1000 PKR</Text>
            <TouchableOpacity style={styles.btn2}>
              <Text style={styles.btn1}>See Details</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.product}>
            <Image source={require('../../../assets/products/2.jpg')}
              style={styles.img}></Image>
            <Text style={styles.imgtxt}>Rs. 1500 PKR</Text>
            <TouchableOpacity style={styles.btn2}>
              <Text style={styles.btn1}>See Details</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.product}>
            <Image source={require('../../../assets/products/3.jpg')}
              style={styles.img}></Image>
            <Text style={styles.imgtxt}>Rs. 5000 PKR</Text>
            <TouchableOpacity style={styles.btn2}>
              <Text style={styles.btn1}>See Details</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.product}>
            <Image source={require('../../../assets/products/4.jpg')}
              style={styles.img}></Image>
            <Text style={styles.imgtxt}>Rs. 3000 PKR</Text>
            <TouchableOpacity style={styles.btn2}>
              <Text style={styles.btn1}>See Details</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.product}>
            <Image source={require('../../../assets/products/5.jpg')}
              style={styles.img}></Image>
            <Text style={styles.imgtxt}>Rs. 1000 PKR</Text>
            <TouchableOpacity style={styles.btn2}>
              <Text style={styles.btn1}>See Details</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.product}>
            <Image source={require('../../../assets/products/6.jpg')}
              style={styles.img}></Image>
            <Text style={styles.imgtxt}>Rs. 1200 PKR</Text>
            <TouchableOpacity style={styles.btn2}>
              <Text style={styles.btn1}>See Details</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.product}>
            <Image source={require('../../../assets/products/7.jpg')}
              style={styles.img}></Image>
            <Text style={styles.imgtxt}>Rs. 4000 PKR</Text>
            <TouchableOpacity style={styles.btn2}>
              <Text style={styles.btn1}>See Details</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}