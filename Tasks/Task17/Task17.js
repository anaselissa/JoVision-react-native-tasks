
import { useState } from 'react';
import { View, Text, Button } from 'react-native';

function Task17() {
    const [showName, setShowName] = useState(false);

    function handlePress() {
        setShowName(!showName);
    }

    return (
        <View>
            <Button
                title={showName ? "Hide" : "Show"}
                onPress={handlePress}
            />

            {showName && <Text>Anas Alissa</Text>}
        </View>
    );
}

export default Task17;
