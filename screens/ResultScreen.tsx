import React, { useState, useEffect } from 'react'
import { View, ScrollView, FlatList, Text, RefreshControl } from 'react-native';
import ResultItem from '../components/ResultItem';
import AsyncStorage from '@react-native-async-storage/async-storage';

function ResultHeader() {
    return (
        <View style={{ flex: 1, marginHorizontal: 10, padding: 8, flexDirection: "row"}}>
            <Text style={{flex: 1, textAlign: 'center', fontFamily: 'VarelaRound-Regular', fontWeight: 'bold'}}>Nick:</Text>
            <Text style={{flex: 1, textAlign: 'center', fontFamily: 'VarelaRound-Regular', fontWeight: 'bold'}}>Score:</Text>
            <Text style={{flex: 1, textAlign: 'center', fontFamily: 'VarelaRound-Regular', fontWeight: 'bold'}}>Type:</Text>
            <Text style={{flex: 1, textAlign: 'center', fontFamily: 'VarelaRound-Regular', fontWeight: 'bold'}}>Date:</Text>
        </View>
    );
}

function ResultScreen() {
    const [results, setResults] = useState([]);
    const [refreshing, setRefreshing] = useState(false);

    const getResults = async () => {
        setRefreshing(true);
        fetch('https://tgryl.pl/quiz/results?last=20')
        .then(res => res.json())
        .then(json => {
            const results = [];
            for (const item of json) {
                results.push({
                    nick: item.nick,
                    score: item.score,
                    total: item.total,
                    type: item.type,
                    date: item.createdOn.slice(0,9)
                });
            }
            setResults(results);
        })
        .catch(error => console.log(error))
        .finally(setRefreshing(false));
    };

    const onRefresh = React.useCallback(() => {
        getResults();
    });

    useEffect(() => {
        getResults()
    }, []);

    return (
        <View style={{ flex: 1 }}>
            <FlatList
                data={results}
                ListHeaderComponent={() => <ResultHeader />}
                renderItem={({item}) => <ResultItem result={item}/>}
                refreshing={refreshing}
                onRefresh={onRefresh}
            />
        </View>
    );
}

export default ResultScreen;