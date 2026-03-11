import { Text, View, Image, StyleSheet, Dimensions } from "react-native";
import Title from "../components/ui/title";
import Colors from "../constants/colors";
import PrimaryButton from "../components/ui/PrimaryButton";

function GameOverScreen({ roundsNumber, userNumber, onStartNewGame }) {
  return (
    <View style={styles.screen}>
      <Title>Game Over!</Title>

      <View style={styles.imageContainer}>
        <Image
          style={styles.image}
          source={require("../assets/images/success.png")}
        />
      </View>

      <Text style={styles.summaryText}>
        Your phone needed{" "}
        <Text style={styles.highlight}>{roundsNumber}</Text> rounds to
        guess the number{" "}
        <Text style={styles.highlight}>{userNumber}</Text>
      </Text>

      <PrimaryButton onPress={onStartNewGame}>
        Start New Game
      </PrimaryButton>
    </View>
  );
}



export default GameOverScreen;

const deviceWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  imageContainer: {
    width: deviceWidth < 300 ? 150: 300,
    height: deviceWidth < 300 ? 150: 300,
    borderRadius: deviceWidth < 300 ? 75: 150,
    borderWidth: 3,
    overflow: "hidden",
    borderColor: Colors.Primary800,
    margin: 36,
  },

  image: {
    height: " 100%",
    width: "100%",
  },
  screen: {
    flex: 1,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  highlight: {
    fontFamily: "open-sans-bold",
    color: Colors.Primary500,
  },
  summaryText: {
    fontFamily: "open-sans",
    fontSize: 24, 
    textAlign: 'center',
    marginBottom: 24
  },
});



