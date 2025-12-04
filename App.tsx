import { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer';
import HomeScreen from './screens/HomeScreen';
import TestScreen from './screens/TestScreen';
import ResultScreen from './screens/ResultScreen';

const Drawer = createDrawerNavigator();

function CustomDrawer({navigation, quizzes}) {
    return (
        <DrawerContentScrollView>
            <DrawerItem label="Home" onPress={() => navigation.navigate('Home')} />
            <DrawerItem label="Results" onPress={() => navigation.navigate('Results')} />
            {quizzes.map((quiz) => {
                return <DrawerItem label={quiz.title} onPress={() => navigation.navigate('Test')} />
            })}
        </DrawerContentScrollView>
    );
}

function App() {
    const quizzes = [
        {
            title: 'Test #1',
            tags: ['tag#1', 'tag#2'],
            description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.'
        }
    ];

    return (
        <SafeAreaProvider>
            <NavigationContainer>
                <Drawer.Navigator
                    initialRouteName="Home"
                    drawerContent={(props) => <CustomDrawer {...props} quizzes={quizzes} />}
                >
                    <Drawer.Screen name='Home' component={HomeScreen} initialParams={{quizzes: quizzes}} options={{title: 'Home Screen'}} />
                    <Drawer.Screen name="Results" component={ResultScreen} options={{title: 'Results'}} />
                    <Drawer.Screen name="Test" component={TestScreen} options={{title: 'Test'}} />
                </Drawer.Navigator>
            </NavigationContainer>
        </SafeAreaProvider>
    );
}

export default App;
