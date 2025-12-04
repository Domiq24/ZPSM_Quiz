import { ScrollView, TouchableOpacity, View } from 'react-native'
import { Text, Button } from '@rneui/themed';
import { useNavigation } from '@react-navigation/native';
import HomeItem from '../components/HomeItem';

function HomeScreen({navigation, route}) {
    return (
        <ScrollView style={{ flex: 1 }}>
            {route.params.quizzes.map((quiz) => {
                return <HomeItem
                    title={quiz.title}
                    tags={quiz.tags}
                    description={quiz.description}
                    navigation={navigation}
                />
            })}
            <View style={{padding: 10, marginTop: 10, alignItems: 'center', justifyContent: 'center'}}>
                <Text>Check your results</Text>
                <Button onPress={() => navigation.navigate('Results')}>Results</Button>
            </View>
        </ScrollView>
    );
}

export default HomeScreen;