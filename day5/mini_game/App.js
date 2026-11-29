
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import colors  from './constants/colors';

import {
  StyleSheet,
  
  ImageBackground
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import GameScreen from './screens/GameScreen';
import StartGameScreen from './screens/StartGameScreen';
import GameOverScreen from './screens/GameOverScreen';

export default function App() {
  const [userNumber, setUserNumber] = useState();
  const [gameIsOver, setGameIsOver] = useState(false);
  

  function pickedNumberHandler(pickedNumber){
    setUserNumber(pickedNumber);
    setGameIsOver(false);
    /// component will be re-rendered only once  and GameScreen will be displayed
  }

  function gameOverHandler(){
    setGameIsOver(true);
  }

  function startNewGameHandler(){
    setUserNumber(null);
    setGameIsOver(false);
  }

  let Screen = <StartGameScreen onPickNumber={pickedNumberHandler}/>;
  if(userNumber){
    Screen=<GameScreen userNumber={userNumber} onGameOver={gameOverHandler}/>
  }
  if (gameIsOver && userNumber) {
    Screen=<GameOverScreen onStartNewGame={startNewGameHandler} />;
  }

  return (
    <>
      <StatusBar style="light" />

      <ImageBackground
        source={require('./assets/Image/background.png')}
        resizeMode="cover"
        style={styles.rootScreen}
        imageStyle={styles.backgroundImage}
      >

        <LinearGradient
          colors={[
            colors.Primary100,
            colors.Accent100,
          ]}
          style={styles.gradient}
        >

        
          {Screen}
        
         
        </LinearGradient>

      </ImageBackground>
    </>
  );
}

const styles = StyleSheet.create({

  rootScreen: {
    flex: 1,
  },
  

  backgroundImage: {
    opacity: 0.15,
  },

  gradient: {
    flex: 1,
  },

});
