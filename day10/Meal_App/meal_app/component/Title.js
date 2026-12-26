import {StyleSheet, Text, View} from 'react-native';

function Title({ children }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>{children}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
    }
});

export default Title;