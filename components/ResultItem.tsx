import { View, Text } from 'react-native';
import { ListItem } from '@rneui/themed';

function ResultItem({result}) {
    return (
        <ListItem style={{marginHorizontal: 10}}>
            <ListItem.Content style={{flex: 1, flexDirection: 'row'}}>
                <Text style={{flex: 1, textAlign: 'center', fontFamily: 'Arvo-Regular'}}>{result.nick}</Text>
                <Text style={{flex: 1, textAlign: 'center', fontFamily: 'Arvo-Regular'}}>{result.score}/{result.total}</Text>
                <Text style={{flex: 1, textAlign: 'center', fontFamily: 'Arvo-Regular'}}>{result.type}</Text>
                <Text style={{flex: 1, textAlign: 'center', fontFamily: 'Arvo-Regular'}}>{result.date}</Text>
            </ListItem.Content>
        </ListItem>
    );
}

export default ResultItem;