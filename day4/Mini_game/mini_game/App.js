
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';

import {
  StyleSheet,
  ImageBackground
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import GameScreen from './screens/GameScreen';
import StartGameScreen from './screens/StartGameScreen';

export default function App() {
  const[userNumber, setUserNumber]= useState();
  function pickedNumberHandler(pickedNumber){
    setUserNumber(pickedNumber);
  }
  let Screen = <StartGameScreen/>;
  if(userNumber){
    Screen=<GameScreen/>
  }
  return (
    <>
      <StatusBar style="light" />

      <ImageBackground
        source={require('./assets/Image/background.png')}
        resizeMode="cover"
        style={styles.rootScreen}
      >

        <LinearGradient
          colors={[
            'rgba(31, 16, 240, 0.7)',
            'rgba(223, 154, 183, 0.88)'
          ]}
          style={styles.gradient}
        >

          <StartGameScreen />
          {screen}
        </LinearGradient>

      </ImageBackground>
    </>
  );
}

const styles = StyleSheet.create({

  rootScreen: {
    flex: 1,
  },

  gradient: {
    flex: 1,
  },

});
