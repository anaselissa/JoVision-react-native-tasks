
import { useState } from 'react';
import { View, Text, Button } from 'react-native';

function Task16() {
    const [showName, setShowName] = useState(false);

    function handlePress() {
        setShowName(!showName);
    }

    return (
        <View>
            <Button title="Show" onPress={handlePress} />

            {showName && <Text>Anas Alissa</Text>}
        </View>
    );
}

export default Task16;
