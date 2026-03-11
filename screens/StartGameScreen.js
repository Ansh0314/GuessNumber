import { useState } from "react";
import { TextInput, View, StyleSheet, Alert, useWindowDimensions} from "react-native";
import PrimaryButton from "../components/ui/PrimaryButton";
import Colors from "../constants/colors";
import Title from "../components/ui/title";
import Card from "../components/ui/card"


import InstructionText from "../components/ui/instructionText";

function StartGameScreen({ onPickNumber }) {
  const [enteredNumber, setEnteredNumber] = useState("");

  const { width, height} = useWindowDimensions();

  function numberInputHandler(enteredText) {
    setEnteredNumber(enteredText);
  }

  function resetInputHandler() {
    setEnteredNumber("");
  }

  function ConfirmInputHandler() {
    const chosenNumber = parseInt(enteredNumber);

    if (isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber > 99) {
      (Alert.alert("Invalid Number", "Number has to be number between 1 to 99"),
        [{ text: "Okay", style: "destructive", onPress: resetInputHandler }]);
      return;
    }

    onPickNumber(chosenNumber);
  }

  const marginTopDistance =  height < 500 ? 70 : 100

  return (
    <View style={[styles.rootContainer, {marginTop: marginTopDistance}]}>
      <Title > Guess my Number</Title>
      <Card>
        <InstructionText> Enter a Number</InstructionText>
        <TextInput
          style={styles.inputStyling}
          maxLength={2}
          keyboardType="number-pad"
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={numberInputHandler}
          value={enteredNumber}
        />
        <View style={styles.buttonAlingment}>
          <View style={styles.buttonContainer}>
            <PrimaryButton onPress={resetInputHandler}> Reset </PrimaryButton>
          </View>
          <View style={styles.buttonContainer}>
            <PrimaryButton onPress={ConfirmInputHandler}>
              {" "}
              Confirm
            </PrimaryButton>
          </View>
        </View>
      </Card>
    </View>
  );
}

export default StartGameScreen;

// const deviceHeight = Dimensions.get('window').height;

const styles = StyleSheet.create({
  rootContainer:{
    flex: 1,
    // marginTop: deviceHeight < 400 ? 70 : 100,
    alignItems: 'center',
  },  

  inputStyling: {
    height: 60,
    width: 50,
    fontSize: 32,
    borderBottomColor: Colors.accent500,
    borderBottomWidth: 2,
    color: Colors.accent500,
    marginVertical: 8,
    fontWeight: "bold",
    textAlign: "center",
  },
  buttonAlingment: {
    flexDirection: "row",
  },
  buttonContainer: {
    flex: 1,
  },
});
