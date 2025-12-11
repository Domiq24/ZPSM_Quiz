import { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { hideSplash } from 'react-native-splash-view';
import TermsScreen from './screens/TermsScreen';
import HomeScreen from './screens/HomeScreen';
import TestScreen from './screens/TestScreen';
import ResultScreen from './screens/ResultScreen';

const Drawer = createDrawerNavigator();

function CustomDrawer({navigation, quizzes, init}) {
    return (
        <DrawerContentScrollView>
            <DrawerItem label="Home" onPress={() => navigation.reset({
                index: 0,
                routes: [{name: 'Home', props: {quizzes: quizzes}}]
             })} />
            <DrawerItem label="Results" onPress={() => navigation.navigate('Results')} />
            {quizzes.map((quiz) => {
                return <DrawerItem label={quiz.title} onPress={() => navigation.navigate('Test', {type: quiz.type, tasks: quiz.tasks})} />
            })}
            <DrawerItem label="Terms & Conditions" onPress={() => navigation.navigate('Terms')}/>
        </DrawerContentScrollView>
    );
}

function App() {
    const [initialRoute, setInitialRoute] = useState('Terms');

    const quizzes = [
        {
            title: 'Test #1',
            tags: ['tag#1', 'tag#2'],
            type: 'test',
            description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.',
            tasks: [
                {
                    question: 'Answer B',
                    answers: [
                        {
                            content: 'Answer A',
                            isCorrect: false
                        },
                        {
                            content: 'Answer B',
                            isCorrect: true
                        },
                        {
                            content: 'Answer C',
                            isCorrect: false
                        },
                        {
                            content: 'Answer D',
                            isCorrect: false
                        }
                    ],
                    duration: 30
                },
                {
                    question: 'Answer B',
                    answers: [
                        {
                            content: 'Answer A',
                            isCorrect: false
                        },
                        {
                            content: 'Answer B',
                            isCorrect: true
                        },
                        {
                            content: 'Answer C',
                            isCorrect: false
                        },
                        {
                            content: 'Answer D',
                            isCorrect: false
                        }
                    ],
                    duration: 30
                },
                {
                    question: 'Answer B',
                    answers: [
                        {
                            content: 'Answer A',
                            isCorrect: false
                        },
                        {
                            content: 'Answer B',
                            isCorrect: true
                        },
                        {
                            content: 'Answer C',
                            isCorrect: false
                        },
                        {
                            content: 'Answer D',
                            isCorrect: false
                        }
                    ],
                    duration: 30
                }
            ]
        },
        {
            title: 'Test #2',
            tags: ['tag#3', 'tag#4'],
            type: 'test',
            description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.',
            tasks: [
                {
                    question: 'Answer A',
                    answers: [
                        {
                            content: 'Answer A',
                            isCorrect: true
                        },
                        {
                            content: 'Answer B',
                            isCorrect: false
                        },
                        {
                            content: 'Answer C',
                            isCorrect: false
                        },
                        {
                            content: 'Answer D',
                            isCorrect: false
                        }
                    ],
                    duration: 30
                },
                {
                    question: 'Answer B',
                    answers: [
                        {
                            content: 'Answer A',
                            isCorrect: false
                        },
                        {
                            content: 'Answer B',
                            isCorrect: true
                        },
                        {
                            content: 'Answer C',
                            isCorrect: false
                        },
                        {
                            content: 'Answer D',
                            isCorrect: false
                        }
                    ],
                    duration: 30
                },
                {
                    question: 'Answer C',
                    answers: [
                        {
                            content: 'Answer A',
                            isCorrect: false
                        },
                        {
                            content: 'Answer B',
                            isCorrect: false
                        },
                        {
                            content: 'Answer C',
                            isCorrect: true
                        },
                        {
                            content: 'Answer D',
                            isCorrect: false
                        }
                    ],
                    duration: 30
                }
            ]
        }
    ];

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
        checkTerms();
        hideSplash();
    }, []);

    return (
        <SafeAreaProvider>
            <NavigationContainer>
                <Drawer.Navigator
                    initialRouteName={initialRoute}
                    drawerContent={(props) => <CustomDrawer {...props} quizzes={quizzes} init={initialRoute} />}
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
