import { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { hideSplash } from 'react-native-splash-view';
import { Divider, Button } from '@rneui/themed';
import { View } from 'react-native';
import NetInfo from "@react-native-community/netinfo";
import _ from 'lodash'
import TermsScreen from './screens/TermsScreen';
import HomeScreen from './screens/HomeScreen';
import TestScreen from './screens/TestScreen';
import ResultScreen from './screens/ResultScreen';

const Drawer = createDrawerNavigator();

function CustomDrawer({navigation, init, quizzes, getQuizzes}) {
    useEffect(() => {
        if(init === "Home")
            navigation.reset({
                index: 0,
                routes: [{name: 'Home', props: {quizzes: quizzes}}]
            });
    }, [quizzes])

    return (
        <DrawerContentScrollView>
            <DrawerItem label="Home" onPress={() => navigation.reset({
                index: 0,
                routes: [{name: 'Home', props: {quizzes: quizzes}}]
             })} />
            <DrawerItem label="Results" onPress={() => navigation.reset({
                index: 1,
                routes: [{name: 'Home', props: {quizzes: quizzes}}, {name: 'Results'}]
            })} />
            <Divider />
            {quizzes.map((quiz) => {
                return <DrawerItem label={quiz.name} onPress={() => navigation.navigate('Test', {type: quiz.name, tasks: _.shuffle(quiz.tasks)})} />
            })}
            <View style={{flex: 1, flexDirection: 'row', justifyContent: 'space-evenly', margin: 10}}>
                <Button onPress={() => {
                    const quiz = quizzes[Math.floor(Math.random() * quizzes.length)];
                    navigation.navigate('Test', {type: quiz.name, tasks: _.shuffle(quiz.tasks)});
                }}
                >
                    Pick Random
                </Button>
                <Button onPress={() => getQuizzes()}>Download Latest</Button>
            </View>
            <Divider />
            <DrawerItem label="Terms & Conditions" onPress={() => navigation.navigate('Terms')}/>
        </DrawerContentScrollView>
    );
}

function App() {
    const [initialRoute, setInitialRoute] = useState('Terms');
    const [quizzes, setQuizzes] = useState([]);
    const [dailyRefresh, setDailyRefresh] = useState(false);
    const { type, isConnected } = NetInfo.useNetInfo();

    let timeoutID;

    const saveQuizzes = async () => {
        if(quizzes.length > 0)
        {
            try {
                const q = JSON.stringify(quizzes);
                await AsyncStorage.setItem('QUIZ_TESTS', q);
            } catch(error) {
                console.log(error);
            }
        }
    }

    const getQuizzes = async () => {
        if(!isConnected)
        {
            try {
                const q = await AsyncStorage.getItem('QUIZ_TESTS');
                setQuizzes((q != null ? JSON.parse(q) : []));
            } catch(error) {
                console.log(error)
            }
        } else {
            const tests = await fetch('https://tgryl.pl/quiz/tests')
            .then(res => res.json())
            .then(json => {
                return json.filter(item => item.name != undefined);
            })
            .catch(error => console.log(error))

            const urls = tests.map(test => fetch(`https://tgryl.pl/quiz/test/${test.id}`))
            Promise.all(urls)
            .then(responses => Promise.all(responses.map(res => res.json())))
            .then(data => {
                const q = [];
                tests.map((test, idx) => {
                    q.push({...test, tasks: data[idx].tasks});
                });
                setQuizzes(_.shuffle(q));
            })
            .catch(error => console.log(error));
        }
    }

    const checkTerms = async () => {
        try {
            const termsAccepted = await AsyncStorage.getItem('ACCEPT_TERMS');
            if (termsAccepted === 'accepted') {
                setInitialRoute('Home');
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        saveQuizzes();
    }, [quizzes]);

    useEffect(() => {
        if(dailyRefresh)
        {
            getQuizzes();
            setDailyRefresh(false);
        } else {
            clearTimeout(timeoutID);
            timeoutID = setTimeout(() => setDailyRefresh(true), 86400000);
        }
    }, [dailyRefresh]);

    useEffect(() => {
        getQuizzes();
        checkTerms();
        hideSplash();
    }, []);

    return (
        <SafeAreaProvider>
            <NavigationContainer>
                <Drawer.Navigator
                    initialRouteName={initialRoute}
                    lazy={false}
                    drawerContent={(props) => <CustomDrawer {...props} quizzes={quizzes} getQuizzes={getQuizzes} init={initialRoute} />}
                >
                    <Drawer.Screen name='Terms' component={TermsScreen} options={{title: 'Terms & Conditions'}} />
                    <Drawer.Screen name='Home' component={HomeScreen} initialParams={{quizzes: quizzes}} options={{title: 'Home Screen'}} />
                    <Drawer.Screen name="Results" component={ResultScreen} options={{title: 'Results'}} />
                    <Drawer.Screen name="Test" component={TestScreen} options={{title: 'Test'}} />
                </Drawer.Navigator>
            </NavigationContainer>
        </SafeAreaProvider>
    );
}

export default App;