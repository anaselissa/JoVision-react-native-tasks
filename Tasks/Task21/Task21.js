
import { useState,useEffect } from 'react';
import { View, Text, Button } from 'react-native';

function MyFunctionPage(){

    useEffect(
     function handlelifecycle(){
        console.log("MyFunctionPage loaded");

        return function handleUnmount(){
            console.log("MyFunctionPage Unloaded");
        }
     }
        ,
        []
    )
    return(
        <View>
            <Text>My Function Page</Text>
        </View>
    )
};
function Task21() {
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

            {showPage && <MyFunctionPage />}
        </View>
    );
}

export default Task21;
