import { Text, StyleSheet } from 'react-native';
import colors from '../../constants/colors';

function Title({ children }) {
    return <Text style={styles.title}>{children}</Text>;
}

export default Title;

const styles = StyleSheet.create({
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.Accent101,
        textAlign: 'center',
        letterSpacing: 0.5,
        borderWidth: 2,
        borderColor: colors.Accent101,
        borderRadius: 8,
        paddingVertical: 12,
        paddingHorizontal: 16,
        alignSelf: 'stretch',
    },
});
