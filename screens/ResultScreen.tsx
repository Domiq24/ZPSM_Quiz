import React, { useState, useEffect } from 'react'
import { View, ScrollView, FlatList, Text, RefreshControl } from 'react-native';
import ResultItem from '../components/ResultItem';
import AsyncStorage from '@react-native-async-storage/async-storage';

function ResultHeader() {
    return (
        <View style={{ flex: 1, marginHorizontal: 10, padding: 8, flexDirection: "row"}}>
            <Text style={{flex: 1, fontWeight: 'bold'}}>Nick:</Text>
            <Text style={{flex: 1, fontWeight: 'bold'}}>Score:</Text>
            <Text style={{flex: 1, fontWeight: 'bold'}}>Type:</Text>
            <Text style={{flex: 1, fontWeight: 'bold'}}>Date:</Text>
        </View>
    );
}

function ResultScreen() {
    const [results, setResults] = useState([]);
    const [refreshing, setRefreshing] = useState(false);

    const getResults = async () => {
        try {
            const rawResults = await AsyncStorage.getItem('QUIZ_RESULTS');
            if(rawResults !== null)
                setResults(JSON.parse(rawResults));
        } catch (error) {
            console.log(error);
        }
    };

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        getResults();
        setRefreshing(false);;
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