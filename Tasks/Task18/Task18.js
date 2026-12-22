import { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

function Task18() {
    const [loading, setLoading] = useState(true);

    function finishLoading() {
        setLoading(false);
    }

    function startLoading() {
        const timer = setTimeout(finishLoading, 5000);

        return function stopTimer() {
            clearTimeout(timer);
        };
    }

    useEffect(startLoading, []);

    return (
        <View style={styles.container}>
            {loading && (
                <View>
                    <ActivityIndicator />
                    <Text>Loading...</Text>
                </View>
            )}

            {!loading && <Text>Anas Alissa</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default Task18;
