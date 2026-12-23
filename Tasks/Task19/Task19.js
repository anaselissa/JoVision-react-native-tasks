
import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';

class MyClassPage extends React.Component {
    render() {
        return (
            <View>
                <Text>My Class Page</Text>
            </View>
        );
    }
}

function Task19() {
    const [showPage, setShowPage] = useState(false);

    function handlePress() {
        setShowPage(!showPage);
    }

    return (
        <View>
            <Button
                title="Show"
                onPress={handlePress}
            />

            {showPage && <MyClassPage />}
        </View>
    );
}

export default Task19;
