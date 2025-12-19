import { TouchableOpacity } from 'react-native';
import { Text, ListItem } from '@rneui/themed';
import _ from 'lodash';

function HomeItem({navigation, quiz}) {
    return (
        <TouchableOpacity style={{margin: 10}} onPress={() => navigation.navigate('Test', {type: quiz.name, tasks: _.shuffle(quiz.tasks)})} >
            <ListItem>
                <ListItem.Content>
                    <ListItem.Title style={{fontSize: 18, fontFamily: 'VarelaRound-Regular'}}>{quiz.name}</ListItem.Title>
                    <Text style={{color: 'blue', marginTop: 16, fontFamily: 'VarelaRound-Regular'}}>{quiz.tags.map((tag) => { return `#${tag} `})}</Text>
                    <Text style={{marginTop: 8, fontFamily: 'Arvo-Regular'}}>{quiz.description}</Text>
                </ListItem.Content>
            </ListItem>
        </TouchableOpacity>
    );
}

export default HomeItem;