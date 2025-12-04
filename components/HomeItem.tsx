import { TouchableOpacity } from 'react-native';
import { Text, ListItem } from '@rneui/themed';

function HomeItem({title, tags, description, navigation}) {
    return (
        <TouchableOpacity style={{margin: 10}} onPress={() => navigation.navigate('Test')} >
            <ListItem>
                <ListItem.Content>
                    <ListItem.Title>
                        <Text h3>{title}</Text>
                    </ListItem.Title>
                    <Text style={{color: 'blue', marginTop: 16}}>{tags.map((tag) => { return `${tag} `})}</Text>
                    <Text style={{marginTop: 8}}>{description}</Text>
                </ListItem.Content>
            </ListItem>
        </TouchableOpacity>
    );
}

export default HomeItem;