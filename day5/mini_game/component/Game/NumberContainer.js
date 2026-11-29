import {View, Text,StyleSheet} from 'react-native';
import { useState } from 'react';
import PrimaryButton from '../UI/PrimaryButton';
import colors from '../../constants/colors';

function NumberContainer({children}){
    return(
        <View style={styles.container}>
            <Text style={styles.numberText}>{children}</Text>
        </View>
    )
}

export default NumberContainer;

const styles = StyleSheet.create({
    container: {
        borderWidth: 4,
        borderColor: colors.Accent101,
        paddingVertical: 20,
        paddingHorizontal: 32,
        marginVertical: 24,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 120,
    },
    numberText: {
        color: colors.Accent101,
        fontSize: 40,
        fontWeight: 'bold',
    },
});
