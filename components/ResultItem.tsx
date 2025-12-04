import { View, Text } from 'react-native';
import { ListItem } from '@rneui/themed';

function ResultItem({nick, points, type, date}) {
    return (
        <ListItem style={{margin: 10}}>
            <ListItem.Content>
                <Text>{nick}</Text>
                <Text>{points}/20</Text>
                <Text>{type}</Text>
                <Text>{date}</Text>
            </ListItem.Content>
        </ListItem>
    );
}

export default ResultItem;