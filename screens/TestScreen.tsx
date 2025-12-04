import { View } from 'react-native';
import { Text, ButtonGroup, Card, LinearProgress } from '@rneui/themed';
import { useNavigation } from '@react-navigation/native';

function TestScreen() {
    const navigation = useNavigation();

    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Card>
                <View>
                    <Text h4>Question 1 of 10</Text>
                    <Text style={{marginTop: 16}}>Time: 60s</Text>
                </View>
                <LinearProgress style={{marginTop: 8}} value={0} />
                <Text style={{marginTop: 8, fontWeight: 'bold', fontSize: 18}}>Question example</Text>
                <Text style={{marginTop: 8}}>
                    Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.
                </Text>
                <ButtonGroup
                    buttons={['Answer A', 'Answer B', 'Answer C', 'Answer D']}
                    onPress={() => navigation.navigate('Results')}
                />
            </Card>
        </View>
    );
}

export default TestScreen;