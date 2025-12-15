import { View } from 'react-native';
import { Text, Button, Card } from '@rneui/themed';
import AsyncStorage from '@react-native-async-storage/async-storage';

function TermsScreen({navigation}) {
    const acceptTerms = async () => {
        try {
            await AsyncStorage.setItem('ACCEPT_TERMS', 'accepted');
            navigation.navigate('Home');
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <View>
            <Card>
                <Card.Title h3  style={{fontFamily: 'VarelaRound-Regular'}}>Terms & Conditions</Card.Title>
                <Card.Divider />
                <Text style={{marginBottom: 20, fontFamily: 'Arvo-Regular'}}>
                    Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.
                </Text>
                <Button onPress={() => acceptTerms()}>
                    Agree
                </Button>
            </Card>
        </View>
    );
}

export default TermsScreen;