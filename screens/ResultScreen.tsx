import { View, ScrollView } from 'react-native';
import ResultItem from '../components/ResultItem';

function ResultScreen() {
    const results = [
        {
            nick: 'asdf',
            points: 12,
            type: 'test 1',
            date: '01-12-2025'
        }
    ];

    return (
        <ScrollView style={{ flex: 1 }}>
            {results.map((result) => {
                return <ResultItem
                    nick={result.nick}
                    points={result.points}
                    type={result.type}
                    date={result.date}
                />
            })}
        </ScrollView>
    );
}

export default ResultScreen;