
import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';

class MyClassPage extends React.Component {
    componentDidMount() {
        console.log("MyClassPage Loaded");
    }

    componentWillUnmount() {
        console.log("MyClassPage Unloaded");
    }

    render() {
        return (
            <View>
                <Text>My Class Page</Text>
            </View>
        );
    }
}

function Task20() {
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

export default Task20;
