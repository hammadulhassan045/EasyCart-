import * as React from 'react';
import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screens/home/Home';
import Login from '../screens/login/Login';
import Register from '../screens/register/Register';
import Welcome from '../screens/welcome/Welcome';

const RootNavigator = createNativeStackNavigator(
    {
        screens : {

            Home: Home,
            Login: Login,
            Register: Register,
            Welcome: Welcome
        }
    }
)
const Navigation = createStaticNavigation(RootNavigator);
export default function MainNavigator() {

    return <Navigation />;

}