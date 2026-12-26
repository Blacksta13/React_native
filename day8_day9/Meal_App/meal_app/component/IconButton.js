import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

function IconButton({  onPress }) {
  return (
    <Pressable 
      onPress={onPress} 
      style={({ pressed }) => pressed && styles.pressed}
    >
      <Icon name="star" size={24} color="white" />
    </Pressable>
  );
}

export default IconButton;

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.7,
  },
});
