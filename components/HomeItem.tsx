import { TouchableOpacity } from 'react-native';
import { Text, ListItem } from '@rneui/themed';

function HomeItem({navigation, quiz}) {
    return (
        <TouchableOpacity style={{margin: 10}} onPress={() => navigation.navigate('Test', {type: quiz.type, tasks: quiz.tasks})} >
            <ListItem>
                <ListItem.Content>
                    <ListItem.Title>{quiz.title}</ListItem.Title>
                    <Text style={{color: 'blue', marginTop: 16}}>{quiz.tags.map((tag) => { return `${tag} `})}</Text>
                    <Text style={{marginTop: 8}}>{quiz.description}</Text>
                </ListItem.Content>
            </ListItem>
        </TouchableOpacity>
    );
}

export default HomeItem;