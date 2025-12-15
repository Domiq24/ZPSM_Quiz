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
            fetch('https://tgryl.pl/quiz/result', {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    nick: 'dp_test',
                    score: (isCorrect ? correctAnswers+1 : correctAnswers),
                    total: tasks.length,
                    type: type
                })
            })
            .catch(error => console.log(error))
            .finally(navigation.reset({
                index: 0,
                routes: [{name: 'Results'}]
            }))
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
                    <Text style={{fontFamily: 'VarelaRound-Regular'}}>Question {currQuestion+1} of {tasks.length}</Text>
                    <Text style={{fontFamily: 'VarelaRound-Regular'}}>Time: {timer}s</Text>
                </View>
                <LinearProgress style={{marginTop: 8}} animation={{duration: 500}} value={(currQuestion+1)/tasks.length} />
                <Text style={{marginTop: 8, fontFamily: 'Arvo-Regular'}}>{tasks[currQuestion].question}</Text>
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