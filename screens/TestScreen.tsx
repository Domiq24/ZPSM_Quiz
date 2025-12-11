import { useState, useEffect, useCallback } from 'react';
import { View } from 'react-native';
import { Text, Button, Card, LinearProgress } from '@rneui/themed';
import { useNavigation, StackActions } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

function TestScreen({navigation, route}) {
    const {type, tasks} = route.params;

    const [correctAnswers, setCorrectAnswers] = useState(0);
    const [currQuestion, setCurrQuestion] = useState(0);
    const [timer, setTimer] = useState(tasks[0].duration);

    let timerId;

    const checkAnswer = async (isCorrect) => {
        if(isCorrect)
            setCorrectAnswers(correctAnswers+1);
        if(currQuestion+1 < tasks.length) {
            clearTimeout(timerId);
            setCurrQuestion(currQuestion+1);
            setTimer(tasks[currQuestion+1].duration);
        } else {
            try {
                const rawResults = await AsyncStorage.getItem('QUIZ_RESULTS');
                if (rawResults !== null) {
                    const results = JSON.parse(rawResults);
                    results.unshift(
                        {
                            nick: 'asdf',
                            score: correctAnswers + (isCorrect ? 1 : 0),
                            total: tasks.length,
                            type: type,
                            date: new Date().toJSON().slice(0, 10)
                        }
                    )
                    await AsyncStorage.setItem('QUIZ_RESULTS', JSON.stringify(results));
                } else {
                    const results = [
                        {
                            nick: 'asdf',
                            score: correctAnswers,
                            total: tasks.length,
                            type: type,
                            date: new Date().toJSON().slice(0, 10)
                        }
                    ]
                    await AsyncStorage.setItem('QUIZ_RESULTS', JSON.stringify(results));
                }
                navigation.reset({
                    index: 0,
                    routes: [{name: 'Results'}]
                });
            } catch (error) {
                console.log(error);
            }
        }
    }

    useEffect(() => {
        if(timer-1 > 0) {
            clearTimeout(timerId);
            timerId = setTimeout(() => setTimer(timer-1), 1000);
        } else
            checkAnswer(false);
    }, [timer])

    return (
        <View>
            <Card>
                <View>
                    <Text>Question {currQuestion+1} of {tasks.length}</Text>
                    <Text>Time: {timer}s</Text>
                </View>
                <LinearProgress style={{marginTop: 8}} animation={{duration: 500}} value={(currQuestion+1)/tasks.length} />
                <Text style={{marginTop: 8}}>{tasks[currQuestion].question}</Text>
                <View style={{marginTop: 10}}>
                    {tasks[currQuestion].answers.map((answer) => {
                        return <Button buttonStyle={{marginVertical: 5}} onPress={() => checkAnswer(answer.isCorrect)}>{answer.content}</Button>
                    })}
                </View>
            </Card>
        </View>
    );
}

export default TestScreen;